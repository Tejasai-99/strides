import React, { useEffect, useState, useRef } from 'react'
import { supabase } from './supabaseClient'

const CONFIG = { passMark: 6, totalQuestions: 10, toastDuration: 3000 }

const questions = [
    {
        id: 1,
        question: "Sequence: 4, 9, 14, 19, ___",
        options: ["21", "22", "23", "24"],
        answer: "24"
    },
    {
        id: 2,
        question: "What is 25% of 240?",
        options: ["50", "60", "75", "80"],
        answer: "60"
    },
    {
        id: 3,
        question: "Train travels 120 km in 2 hours. Speed?",
        options: ["30 km/hr", "45 km/hr", "60 km/hr", "75 km/hr"],
        answer: "60 km/hr"
    },
    {
        id: 4,
        question: "Synonym of Rapid:",
        options: ["Quick", "Slow", "Lazy", "Weak"],
        answer: "Quick"
    },
    {
        id: 5,
        question: "Antonym of Expand:",
        options: ["Grow", "Enlarge", "Contract", "Increase"],
        answer: "Contract"
    },
    {
        id: 6,
        question: "Choose correct sentence:",
        options: [
            "She don’t like tea.",
            "She doesn’t likes tea.",
            "She doesn’t like tea.",
            "She don’t likes tea."
        ],
        answer: "She doesn’t like tea."
    },
    {
        id: 7,
        question: "Output: int x = 3;   printf(\"%d\", x * x);",
        options: ["9", "6", "3", "12"],
        answer: "9"
    },
    {
           id: 8,
    question: 
`Loop Output:

for(int i = 1; i < 4; i++)
    printf("%d ", i + 1);`,
    options: ["2 3 4", "3 4 5", "1 2 3", "2 3"],
    answer: "2 3 4"
    },
    {
        id: 9,
    question: 
`Condition:

int a = 7;

if(a > 5)
    printf("YES");
else
    printf("NO");`,
    options: ["YES", "NO"],
    answer: "YES"
    },
    {
          id: 10,
    question: 
`Array Sum:

int arr[3] = {1, 2, 3};

printf("%d", arr[0] + arr[2]);`,
    options: ["4", "3", "5", "6"],
    answer: "4"
    }
];

const debugData = {
 python: [
    {
      broken: `a = int(input("Enter first number: "))
b = int(input("Enter second number: "))
sum = a + B
prit("Sum is", sum)`,
      fixed: `a = int(input("Enter first number: "))
b = int(input("Enter second number: "))
sum = a + b
print("Sum is", sum)`,
      hint: "Python is case-sensitive. Variable 'B' is undefined and 'print' is misspelled."
    },
    {
      broken: `x = int(input("Enter x: "))
y = int(input("Enter y: "))
z = int(input("Enter z: "))
if x > y & x > z:
    print(x "is largest")
elif y > z:
    print(y, "is largest")
else:
    print(x, "is largest")`,
      fixed: `x = int(input("Enter x: "))
y = int(input("Enter y: "))
z = int(input("Enter z: "))
if x > y and x > z:
    print(x, "is largest")
elif y > z:
    print(y, "is largest")
else:
    print(z, "is largest")`,
      hint: "Use 'and' instead of '&' and correct the print syntax."
    }
  ],

  java: [
    {
      broken: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int sum = a + B
        System.out.println("Sum is " + sum)
    }
}`,
      fixed: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int sum = a + b;
        System.out.println("Sum is " + sum);
    }
}`,
      hint: "Java is case-sensitive and every statement must end with a semicolon."
    },
    {
      broken: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in)
        int x = sc.nextInt();
        int y = sc.nextInt();
        int z = sc.nextInt();
        if(x > y & x > z)
            System.out.println(x " is largest");
        else if(y > z)
            System.out.println(y + " is largest");
        else
            System.out.println(x + " is largest");
    }
}`,
      fixed: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        int y = sc.nextInt();
        int z = sc.nextInt();
        if(x > y && x > z)
            System.out.println(x + " is largest");
        else if(y > z)
            System.out.println(y + " is largest");
        else
            System.out.println(z + " is largest");
    }
}`,
      hint: "Use '&&' for logical AND, add missing semicolon, and fix string concatenation."
    }
  ],

  c: [
    {
      broken: `#include
int main() {
    int a, b, sum;
    print("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    sum = a + b;
    printf("Sum is %d\\n", sum)
    return 0;
}`,
      fixed: `#include <stdio.h>
int main() {
    int a, b, sum;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    sum = a + b;
    printf("Sum is %d\\n", sum);
    return 0;
}`,
      hint: "C does not have 'print'. Header file and semicolon are missing."
    },
    {
      broken: `#include <stdio.h>
int main() {
    int x, y, z;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &x, &y, z);
    if(x > y & x > z)
        printf("%d is largest", x);
    else if(y > z)
        printf("%d is largest", y);
    else
        printf("%d is largest", x);
    return 0;
}`,
      fixed: `#include <stdio.h>
int main() {
    int x, y, z;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &x, &y, &z);
    if(x > y && x > z)
        printf("%d is largest", x);
    else if(y > z)
        printf("%d is largest", y);
    else
        printf("%d is largest", z);
    return 0;
}`,
      hint: "scanf needs addresses, use '&&' for logical AND, and print the correct variable."
    }
  ]
}

function useCountdown(initialSeconds, onTick, onEnd){
  const [remaining, setRemaining] = useState(initialSeconds)
  const intervalRef = useRef(null)
  useEffect(()=>{ onTick && onTick(formatTime(remaining)) }, [remaining])
  function start(){ if(intervalRef.current) return; intervalRef.current = setInterval(()=>{ setRemaining(r => { if(r-1<=0){ clearInterval(intervalRef.current); intervalRef.current = null; onEnd && onEnd(); return 0 } return r-1 }) },1000) }
  function stop(){ if(intervalRef.current){ clearInterval(intervalRef.current); intervalRef.current = null } }
  function reset(sec){ stop(); setRemaining(sec) }
  return { remaining, start, stop, reset }
}

function formatTime(sec){ const m=Math.floor(sec/60); const s=sec%60; return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}` }

export default function App(){
  const [stage, setStage] = useState('login') // login, r1, result, r2intro, r2game, r3
  const [name, setName] = useState('')
  const [roll, setRoll] = useState('')
  const [userAnswers, setUserAnswers] = useState({})
  const [score, setScore] = useState(0)
  const [toasts, setToasts] = useState([])
  const [currentLang, setCurrentLang] = useState('')
  const [bugIndex, setBugIndex] = useState(0)
  const [codeEditor, setCodeEditor] = useState('')
  const [bugFeedback, setBugFeedback] = useState('')
  const [r3Input, setR3Input] = useState('')
  const [r3Feedback, setR3Feedback] = useState('')

  const [dbId, setDbId] = useState(null)
  const [startR1, setStartR1] = useState(null)
  const [startR2, setStartR2] = useState(null)
  const [startR3, setStartR3] = useState(null)
  const [round1Score, setRound1Score] = useState(null)
  const [round2Score, setRound2Score] = useState(null)
  const [round3Score, setRound3Score] = useState(null)
  const [round1Time, setRound1Time] = useState(null)
  const [round2Time, setRound2Time] = useState(null)
  const [round3Time, setRound3Time] = useState(null)

  const r1Timer = useRef(null)
  const r2Timer = useRef(null)
  const r3Timer = useRef(null)
  const [timerText, setTimerText] = useState('')

  const headerForStage = () => {
    if (stage === 'login') return { title: 'Cipher Quest', subtitle: 'Decode the Future' }
    if (stage === 'r1') return { title: 'Round 1', subtitle: 'Decryption' }
    if (stage === 'result') return { title: 'System Audit', subtitle: 'Results' }
    if (stage === 'r2intro' || stage === 'r2game') return { title: 'Round 2', subtitle: 'Syntax Audit' }
    if (stage === 'r3') return { title: 'Round 3', subtitle: 'Logic Core' }
    if (stage === 'complete') return { title: 'Cipher Quest Completed', subtitle: 'System Integrity Restored' }
    return { title: 'Cipher Quest', subtitle: 'Decode the Future' }
  }

  useEffect(()=>{ hideTimer(); }, [])

  function pushToast(msg, type='success'){ const id = Date.now()+Math.random(); setToasts(t=>[...t, {id,msg,type}]); setTimeout(()=>{ setToasts(t=>t.filter(x=>x.id!==id)) }, CONFIG.toastDuration) }

  function hideTimer(){ setTimerText('') }
  function showTimer(){ if(!timerText) setTimerText('06:00') }

  async function handleLogin(e){
    e.preventDefault()
    if(!name.trim()||!roll.trim()){ pushToast('Please provide Name and Roll Number.','error'); return }
    try{
      // insert a new record and capture id
      const { data, error } = await supabase.from('exam_results').insert({ name: name.trim(), roll_number: roll.trim() }).select().single()
      if(error){ console.error('insert error', error); pushToast('DB insert failed','error') }
      else if(data){ setDbId(data.id) }
    }catch(err){ console.error(err); pushToast('DB error','error') }
    setStage('r1'); pushToast('Welcome '+name+'. Starting Round 1...', 'success'); setTimeout(()=> startRound1(), 300)
  }

  function startRound1(){
    setUserAnswers({});
    setStage('r1');
    setScore(0);
    setTimerText(formatTime(360));
    setStartR1(Date.now())
    if(r1Timer.current){ clearInterval(r1Timer.current); r1Timer.current = null }
    let rem = 360;
    setTimerText(formatTime(rem));
    r1Timer.current = setInterval(()=>{
      rem--;
      setTimerText(formatTime(rem));
      if(rem<=0){
        clearInterval(r1Timer.current);
        r1Timer.current=null;
        pushToast('Time up — Round 1 auto-submitted','error');
        submitRound1(true);
      }
    },1000)
  }

  async function submitRound1(auto=false){
    if(r1Timer.current){ clearInterval(r1Timer.current); r1Timer.current=null }
    let sc=0; questions.forEach(q=>{ if(userAnswers[q.id]===q.answer) sc++ });
    setScore(sc);
    setRound1Score(sc);
    const timeSec = startR1 ? Math.max(0, Math.floor((Date.now() - startR1)/1000)) : null
    setRound1Time(timeSec)
    setStage('result')
    if(sc>=CONFIG.passMark){ pushToast('Qualification Confirmed!','success') } else { pushToast('Score below threshold.','error') }

    // update DB if available
    try{
      if(dbId){
        await supabase.from('exam_results').update({ round1_score: sc, time_taken_round1: timeSec }).eq('id', dbId)
      } else if(roll){
        await supabase.from('exam_results').update({ round1_score: sc, time_taken_round1: timeSec }).eq('roll_number', roll)
      }
    }catch(e){ console.error('DB update r1', e) }
  }

  function startRound2Intro(){ setStage('r2intro'); setTimerText('') }

  function loadBug(lang){
    setCurrentLang(lang);
    setBugIndex(0);
    setCodeEditor(debugData[lang][0].broken);
    setBugFeedback('');
    setStage('r2game');
    setStartR2(Date.now())
    if(r2Timer.current){ clearInterval(r2Timer.current); r2Timer.current = null }
    let rem = 420;
    setTimerText(formatTime(rem));
    r2Timer.current = setInterval(()=>{
      rem--;
      setTimerText(formatTime(rem));
      if(rem<=0){ clearInterval(r2Timer.current); r2Timer.current=null; pushToast('Round 2 Time Over — Auto-fail','error') }
    },1000)
  }

  async function runPatch(){
    const data = debugData[currentLang][bugIndex];
    if(codeEditor.replace(/\s+/g,'')===data.fixed.replace(/\s+/g,'')){
      setBugFeedback('✅ Patch Successful.');
      pushToast('Bug fixed!','success');
      setTimeout(async ()=>{
        if(bugIndex+1 < debugData[currentLang].length){
          const next = bugIndex+1; setBugIndex(next); setCodeEditor(debugData[currentLang][next].broken); setBugFeedback('')
        } else {
          if(r2Timer.current){ clearInterval(r2Timer.current); r2Timer.current=null }
          const r2score = debugData[currentLang].length
          setRound2Score(r2score)
          const timeSec2 = startR2 ? Math.max(0, Math.floor((Date.now() - startR2)/1000)) : null
          setRound2Time(timeSec2)
          pushToast('Round 2 Complete. Initializing Round 3...','success');
          try{
            if(dbId){ await supabase.from('exam_results').update({ round2_score: r2score, time_taken_round2: timeSec2 }).eq('id', dbId) }
            else if(roll){ await supabase.from('exam_results').update({ round2_score: r2score, time_taken_round2: timeSec2 }).eq('roll_number', roll) }
          }catch(e){ console.error('DB update r2', e) }
          setTimeout(()=> startRound3(), 1500)
        }
      },1500)
    } else { setBugFeedback('❌ Syntax Error Detected.'); pushToast(data.hint,'error') }
  }

  function startRound3(){
    setStage('r3');
    setStartR3(Date.now())
    if(r3Timer.current){ clearInterval(r3Timer.current); r3Timer.current=null }
    let rem=420; setTimerText(formatTime(rem));
    r3Timer.current = setInterval(()=>{ rem--; setTimerText(formatTime(rem)); if(rem<=0){ clearInterval(r3Timer.current); r3Timer.current=null; setStage('r3'); pushToast('Round 3 Time Over','error') } },1000)
  }

  async function verifyR3(){
    if(r3Input.trim()==='2'){
      if(r3Timer.current){ clearInterval(r3Timer.current); r3Timer.current=null }
      setR3Feedback('✅ ACCESS GRANTED.');
      pushToast('Decryption Successful.','success');
      const r3score = 1
      setRound3Score(r3score)
      const timeSec3 = startR3 ? Math.max(0, Math.floor((Date.now() - startR3)/1000)) : null
      setRound3Time(timeSec3)
      // update DB with round3 and totals
      try{
        const total_score = (round1Score || 0) + (round2Score || 0) + r3score
        const total_time = (round1Time || 0) + (round2Time || 0) + (timeSec3 || 0)
        if(dbId){ await supabase.from('exam_results').update({ round3_score: r3score, time_taken_round3: timeSec3, total_score, total_time_seconds: total_time }).eq('id', dbId) }
        else if(roll){ await supabase.from('exam_results').update({ round3_score: r3score, time_taken_round3: timeSec3, total_score, total_time_seconds: total_time }).eq('roll_number', roll) }
      }catch(e){ console.error('DB update r3', e) }
      setTimeout(()=>{ setStage('complete') }, 1000)
    } else {
      setR3Feedback('❌ ACCESS DENIED.');
      pushToast('Incorrect Value. Calculation Error.','error');
      setR3Input('')
    }
  }

  return (
    <div>
      <canvas id="confetti-canvas"></canvas>
      <div id="toast-container">{toasts.map(t=> <div key={t.id} className={`toast ${t.type}`}>{t.type==='success'? '✅':''} {t.msg}</div>)}</div>
      <div className="container">
        <header>
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
            <div>
              <h1>{headerForStage().title}</h1>
              <p className="subtitle">{headerForStage().subtitle}</p>
            </div>
            <div id="timer" className={`timer ${!timerText?'hidden':''}`}>{timerText || '06:00'}</div>
          </div>
        </header>

        {stage==='login' && (
          <div className="login-screen">
            <div className="card-glass login-card">
              <h2 style={{textAlign:'center'}}>Participant Login</h2>
              <p className="subtitle" style={{textAlign:'center'}}>Enter details to start the test</p>
              <form onSubmit={handleLogin}>
                <div style={{display:'flex', flexDirection:'column', gap:'0.5rem'}}>
                  <label className="cyber-label">Name</label>
                  <input value={name} onChange={e=>setName(e.target.value)} className="cyber-input" type="text" placeholder="Full name" required />
                  <label className="cyber-label">Roll Number</label>
                  <input value={roll} onChange={e=>setRoll(e.target.value)} className="cyber-input" type="text" placeholder="Roll number" required />
                </div>
                <div className="controls" style={{justifyContent:'center', marginTop:'1rem'}}>
                  <button type="submit" className="submit-btn">Start Test</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {stage==='r1' && (
          <form onSubmit={e=>{ e.preventDefault(); submitRound1(false) }} id="quiz-form">
            <div className="progress-container"><div className="progress-bar" style={{width: `${(Object.keys(userAnswers).length/CONFIG.totalQuestions)*100}%`}} /></div>
            <div id="quiz-container" className="quiz-wrapper">
              {questions.map((q, idx)=> (
                <div key={q.id} className="card-glass question-card" style={{backgroundColor:'rgba(17,24,39,0.4)'}}>
                  <h3 className="question-text">{idx+1}. {q.question}</h3>
                  <div className="options-grid">
                    {q.options.map(opt=> (
                      <button key={opt} type="button" className={`option-btn ${userAnswers[q.id]===opt? 'selected':''}`} onClick={()=>{ setUserAnswers(a=> ({...a, [q.id]:opt})) }}>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="controls"><button type="submit" className="submit-btn">Submit Round 1</button></div>
          </form>
        )}

        {stage==='result' && (
          <div className="card-glass result-container">
            <h2>System Audit Complete</h2>
            <div className="score-badge"><span id="score">{score}</span>/10</div>
            <p id="feedback-msg">{score>=CONFIG.passMark ? 'Performance: OPTIMAL. Proceeding to Round 2.' : 'Performance: SUBOPTIMAL. System reset required.'}</p>
            <div id="action-buttons">{score>=CONFIG.passMark ? <button className="submit-btn" onClick={()=> startRound2Intro()}>Initiate Round 2</button> : <button className="submit-btn" onClick={()=> window.location.reload()}>Reboot</button>}</div>
          </div>
        )}

        {stage==='r2intro' && (
          <div id="round2-intro" className="container" style={{textAlign:'center'}}>
            <header><h1>Round 2: Syntax Audit</h1><p className="subtitle">Select Protocol for Debugging</p></header>
            <div className="options-grid">
              {Object.keys(debugData).map(lang=> (
                <button key={lang} className="option-btn lang-btn" onClick={()=> loadBug(lang)}>{lang.toUpperCase()}</button>
              ))}
            </div>
          </div>
        )}

        {stage==='r2game' && (
          <div id="round2-game" className="container">
            <header><h2 id="lang-title">Debugging Protocol: {currentLang.toUpperCase()}</h2><div style={{color:'var(--primary)'}}>Bug {bugIndex+1}/{debugData[currentLang].length} Detected</div></header>
            <div className="card-glass question-card">
              <p className="question-text">Identify and rectify the syntax anomaly:</p>
              <textarea id="code-editor" value={codeEditor} onChange={e=>setCodeEditor(e.target.value)} spellCheck={false} />
              <div id="bug-feedback" style={{marginTop:'1rem', minHeight:'1.5rem', fontWeight:600}}>{bugFeedback}</div>
            </div>
            <div className="controls"><button id="run-code-btn" className="submit-btn" onClick={runPatch}>Execute Patch ▶</button></div>
          </div>
        )}

        {stage==='r3' && (
          <div id="round3-game" className="container">
            <header><h1>Round 3: Logic Core</h1><p className="subtitle">Solve the sequence to unlock the vault</p></header>
            <div className="card-glass question-card">
              <p className="question-text" style={{whiteSpace:'pre-line'}}>{`Step 1: Find the smallest even prime number
Step 2: Add the cube root of 27
Step 3: Multiply the result by 5
Step 4: Convert the number into binary
Step 5: Count the number of 0s`}</p>
              <input type="number" id="folder-input" className="cyber-input" value={r3Input} onChange={e=>setR3Input(e.target.value)} placeholder="Enter final numeric value..." />
              <div id="r3-feedback" style={{marginTop:'1rem', minHeight:'1.5rem', fontWeight:600}}>{r3Feedback}</div>
            </div>
            <div className="controls"><button id="r3-verify-btn" className="submit-btn" onClick={verifyR3}>Verify Output</button></div>
          </div>
        )}

        {stage==='complete' && (
          <div className="card-glass" style={{textAlign:'center'}}>
            <h1 style={{fontSize:'3rem', marginBottom:'1rem'}}>Cipher Quest Completed</h1>
            <p className="subtitle">System Integrity Restored 100%</p>
            <div style={{fontSize:'5rem', margin:'2rem 0'}}>🏆</div>
            <button className="submit-btn" onClick={()=> window.location.reload()}>System Reboot</button>
          </div>
        )}

      </div>
    </div>
  )
}
