import test from 'node:test';
import assert from 'node:assert/strict';
import {absenceSummary, suggestedPurpose, nextPending, purposes, messageText} from '../assets/guardian.mjs';

const record = (date, status = 'A') => ({date, records: {a:status}});
const day = '2026-01-05'; // Monday
const records = [
  record('2025-12-28','P'), record('2025-12-29'), record('2026-01-04'),
  record('2026-01-01'), record('2025-12-30'), record('2026-01-02','L'),
  {date:'2026-01-03', records:{b:'A'}}, record(day), record('2026-01-06')
];
const holidays = [{startDate:'2025-12-30', endDate:'2025-12-31'}];
const leaves = [{studentId:'a', startDate:'2026-01-01', endDate:'2026-01-01'}];
const summary = absenceSummary('a',day,records,holidays,leaves);

test('previous register week crosses a year and excludes leave, holidays, missing marks and later dates',()=>{
  assert.deepEqual(summary,{
    start:'2025-12-29',end:'2026-01-04',previous:['2025-12-29','2026-01-04'],
    week:1,month:2,consecutive:2,lastPresent:'2025-12-28'
  });
  assert.equal(suggestedPurpose(summary),'repeated');
});
test('Sunday uses the previous completed week, not the trailing seven days',()=>{
  const sunday=absenceSummary('a','2026-01-11',records,holidays,leaves);
  assert.deepEqual(sunday.previous,summary.previous);
  assert.equal(sunday.week,2);
});
test('one or zero absences suggests single absence and never invents repeated dates',()=>{
  for(const count of [0,1]){
    const single=absenceSummary('a',day,records.slice(0,count+1),[],[]);
    assert.equal(suggestedPurpose(single),'absence');
    const text=messageText('Ali','repeated','English',day,single);
    if(count)assert.match(text,/1 Quran class last week/);
    else assert.equal(text,'');
  }
});
test('nine purposes in both languages with blank custom drafts and correct dates',()=>{
  assert.equal(Object.keys(purposes).length,9);
  for(const lang of ['English','Urdu']){
    for(const purpose of Object.keys(purposes)){
      const text=messageText('Ali',purpose,lang,day,summary);
      if(purpose==='custom')assert.equal(text,'');
      else assert.match(text,lang==='English'?/Assalamu/:/السلام/);
      assert.doesNotMatch(text,/undefined|\[date\]/);
    }
  }
  const message=messageText('Ali','repeated','English',day,summary);
  assert.match(message,/2 Quran classes last week \(29 Dec 2025, 4 Jan 2026\)/);
  assert.doesNotMatch(message,/5 Jan 2026/);
  assert.match(messageText('Ali','absence','English',day,summary),/5 Jan 2026/);
});
test('manual Next skips completed students, wraps, and never returns the current student',()=>{
  const students=['a','b','c'].map(id=>({id}));
  assert.equal(nextPending(students,'a',id=>id==='b').id,'c');
  assert.equal(nextPending(students,'c',()=>false).id,'a');
  assert.equal(nextPending(students,'b',id=>id!=='b'),undefined);
  assert.equal(nextPending(students,'a',()=>true),undefined);
  assert.equal(nextPending([], 'a',()=>false),undefined);
});
