function valid(txt){
assert(txt&&typeof txt==='string');
let where=txt.search(/undefined|NaN|null/);
if(where>=0)throw Error(pos+" "+txt.slice(Math.max(0,where-100),where+110));
for(let e of txt.matchAll(/(?:onclick|oninput)="(.*?)"/g))new Function(e[1]);
}
let numSteps=0,numRoutes=0;
for(let i=1;i<=50;i++){
 location.hash='#lesson-'+i;fromHash();assert(pos===i);teacher();book.close();
 if(i===1){
 go(1);for(let k=0;k<16;k++)advance();go(2);go(3);for(q=0;q<6;q++){solved=false;showQuiz();answer(questions[q][2]);assert(solved)}showQuiz();continue}
 valid($('lesson').innerHTML);valid(picture());
 for(let j=0;j<L.build.length;j++){inspect(j);book.close()}
 toSection(1);for(let r=0;r<routes().length;r++){route=r;valid(routeBlock());numRoutes++}route=0;
 L.build.forEach(()=>{addStep();numSteps++});assert(buildAt===L.build.length);valid($('lesson').innerHTML);
 toSection(2);valid(program());valid(plan().join(' '));valid(picture());valid(inputBox());assert(hotIndex()>=0&&hotIndex()<plan().length,'plan '+pos);
 arm();update(.12);redraw();valid(picture());pause();
 for(const e of inputBox().matchAll(/onclick="((?:setV|labAct)\(.*?)"/g)){eval(e[1]);valid(picture());valid(program());valid(inputBox());}
 toSection(3);for(q=0;q<6;q++){solved=false;quizLab();valid($('lesson').innerHTML);respond((quizItem().right+1)%3);assert(!solved);respond(quizItem().right);assert(solved)}quizLab();assert(progress[N].quiz&&progress[N].build);
}
openShelf();valid($('shelf').innerHTML);assert(($('shelf').innerHTML.match(/class="shelfitem/g)||[]).length===50);book.close();
enter(7);setV('c',0);runPause();assert(!S.play);setV('c',1);runPause();update(1.1);assert(S.angle===180);
enter(11);setV('a',0);assert(modelState().lamp);setV('b',1);assert(modelState().fan);
enter(18);slide('b',220);assert(modelState().left&&modelState().right);
enter(20);setV('a',1);assert(labStatus()==='Turn right');setV('b',1);assert(labStatus()==='Stop');
enter(22);setV('c',1);slide('a',30);assert(labStatus()==='Tipping risk');setV('b',1);assert(labStatus()==='Balanced');
enter(28);[...'RRRRFFFF'].forEach(labAct);assert(S.score===3);
enter(30);labAct('5');assert(labStatus()==='Row 2 · Column 2');
enter(31);[...'1243#'].forEach(labAct);assert(!S.open);[...'1234#'].forEach(labAct);assert(S.open);
enter(34);[...'2468#'].forEach(labAct);assert(!S.open);labAct('car');[...'2468#'].forEach(labAct);assert(S.open);labAct('car');assert(!S.open);
enter(34,true);valid(picture());enter(37);for(let i=0;i<5;i++)labAct('tap');assert(S.score===5);
enter(40);for(let i=0;i<8;i++)labAct('step');assert(labStatus()==='Arrived!');
enter(41);labAct('preview');labAct('helper');assert(S.b===0);labAct('preview');labAct('yes');assert(S.b===2);
enter(44);labAct('link');labAct('R');assert(S.cmd==='R');update(1);assert(S.cmd==='S');
enter(46);labAct('listen');labAct('hear');assert(S.result==='Forward');
enter(50);labAct('open');assert(!S.open);labAct('link');labAct('open');assert(!S.open);labAct('visit');assert(!S.open);labAct('open');assert(S.open);labAct('link');assert(!S.open);labAct('link');labAct('open');labAct('visit');assert(!S.open);
console.log('PASS 50 classes, 300 quiz questions, '+(numSteps+16)+' steps, '+numRoutes+' routes + disco, model scenarios');
