document.addEventListener('DOMContentLoaded', () => {

    const questions = [
        // Nível 1
        {shape:'quadrado', ask:'Qual a soma dos ângulos internos?', options:['180°','360°','90°','270°'], answer:'360°'},
        {shape:'triangulo', ask:'Qual a soma dos ângulos internos?', options:['180°','360°','90°','270°'], answer:'180°'},
        {shape:'pentagono', ask:'Qual a soma dos ângulos internos?', options:['540°','360°','720°','450°'], answer:'540°'},
        {shape:'circulo', ask:'Qual a soma dos ângulos internos?', options:['0°','360°','180°','Não se aplica'], answer:'Não se aplica'},
        // Nível 2
        {shape:'hexagono', ask:'Quantos lados possui?', options:['5','6','7','8'], answer:'6'},
        {shape:'losango', ask:'Qual a soma dos ângulos internos?', options:['360°','180°','270°','90°'], answer:'360°'},
        {shape:'trapezio', ask:'Qual a soma dos ângulos internos?', options:['180°','360°','540°','450°'], answer:'360°'},
        // Nível 3
        {shape:'octogono', ask:'Quantos lados possui?', options:['6','7','8','9'], answer:'8'},
        {shape:'heptagono', ask:'Qual a soma dos ângulos internos?', options:['900°','720°','540°','1080°'], answer:'900°'},
        {shape:'elipse', ask:'Qual a soma dos ângulos internos?', options:['0°','360°','180°','Não se aplica'], answer:'Não se aplica'},
    ];

    let score = 0, level = 1, current = 0, timer = 15, interval;
    let playerName = '';

    const startScreen = document.getElementById('start-screen');
    const gameScreen = document.getElementById('game-screen');
    const playerDisplay = document.getElementById('playerDisplay');
    const questionEl = document.getElementById('question');
    const buttons = [
        document.getElementById('ans1'),
        document.getElementById('ans2'),
        document.getElementById('ans3'),
        document.getElementById('ans4')
    ];
    const scoreEl = document.getElementById('score');
    const levelEl = document.getElementById('level');
    const timeEl = document.getElementById('time');
    const canvas = document.getElementById('figure');
    const ctx = canvas.getContext('2d');
    const correctSound = document.getElementById('correctSound');
    const wrongSound = document.getElementById('wrongSound');

    // Função para iniciar o jogo
    document.getElementById('startBtn').addEventListener('click', () => {
        playerName = document.getElementById('playerName').value || 'Jogador';
        playerDisplay.innerText = `Jogador: ${playerName}`;
        startScreen.style.display = 'none';
        gameScreen.style.display = 'block';
        loadQuestion();   // <<< Correção: chamar a primeira questão
        startTimer();
    });

    function drawShape(shape){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle='#1E90FF'; ctx.strokeStyle='#000'; ctx.lineWidth=2;
        const w=canvas.width,h=canvas.height;
        canvas.classList.add('animate');
        setTimeout(()=>canvas.classList.remove('animate'),300);

        switch(shape){
            case 'quadrado': ctx.fillRect(60,60,130,130); ctx.strokeRect(60,60,130,130); break;
            case 'triangulo': ctx.beginPath(); ctx.moveTo(w/2,50); ctx.lineTo(50,h-50); ctx.lineTo(w-50,h-50); ctx.closePath(); ctx.fill(); ctx.stroke(); break;
            case 'pentagono': drawPolygon(5,w/2,h/2,70); break;
            case 'hexagono': drawPolygon(6,w/2,h/2,70); break;
            case 'octogono': drawPolygon(8,w/2,h/2,70); break;
            case 'heptagono': drawPolygon(7,w/2,h/2,70); break;
            case 'losango': ctx.beginPath(); ctx.moveTo(w/2,50); ctx.lineTo(180,h/2); ctx.lineTo(w/2,h-50); ctx.lineTo(70,h/2); ctx.closePath(); ctx.fill(); ctx.stroke(); break;
            case 'trapezio': ctx.beginPath(); ctx.moveTo(70,60); ctx.lineTo(w-70,60); ctx.lineTo(w-50,h-60); ctx.lineTo(50,h-60); ctx.closePath(); ctx.fill(); ctx.stroke(); break;
            case 'circulo': case 'elipse': ctx.beginPath(); ctx.ellipse(w/2,h/2,70,50,0,0,2*Math.PI); ctx.fill(); ctx.stroke(); break;
        }
    }

    function drawPolygon(sides,cx,cy,r){
        ctx.beginPath();
        for(let i=0;i<sides;i++){
            let angle=(i*2*Math.PI/sides)-Math.PI/2;
            let x=cx+r*Math.cos(angle),y=cy+r*Math.sin(angle);
            i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    function loadQuestion(){
        if(current >= questions.length){
            alert(`Fim do nível ${level}! Pontuação: ${score}`);
            current=0;
            level++;
            timer=Math.max(5,15-level);
        }

        const q = questions[current];
        drawShape(q.shape);
        questionEl.innerText = `Fase ${current+1} - ${q.ask}`;

        buttons.forEach((btn,i)=>{
            btn.innerText = q.options[i];  // <<< Garantir que o texto apareça
            btn.className = '';
            btn.disabled = false;

            btn.onclick = ()=>{
                clearInterval(interval);
                buttons.forEach(b=>b.disabled=true);

                if(btn.innerText === q.answer){
                    score += 10*level + timer;
                    btn.classList.add('correct');
                    correctSound.play();
                } else {
                    btn.classList.add('wrong');
                    wrongSound.play();
                }

                setTimeout(()=>{
                    current++;
                    scoreEl.innerText=`Pontuação: ${score}`;
                    levelEl.innerText=`Nível: ${level}`;
                    timer=Math.max(5,15-level);
                    loadQuestion();
                    startTimer();  // <<< Garantir que o timer reinicie
                },500);
            }
        });
    }

    function startTimer(){
        timeEl.innerText=timer;
        clearInterval(interval);
        interval=setInterval(()=>{
            timer--;
            timeEl.innerText=timer;
            if(timer<=0){
                clearInterval(interval);
                current++;
                loadQuestion();
            }
        },1000);
    }
})
const questions = [
    {shape:'quadrado', ask:'Qual a soma dos ângulos internos?', 
     options:['180°','360°','90°','270°'], answer:'360°',
     hint: 'Use a fórmula (n-2) * 180°, aqui n=4.'},

    {shape:'triangulo', ask:'Qual a soma dos ângulos internos?', 
     options:['180°','360°','90°','270°'], answer:'180°',
     hint: 'Triângulo tem 3 lados, então (3-2)*180° = 180°.'},

    {shape:'pentagono', ask:'Qual a soma dos ângulos internos?', 
     options:['540°','360°','720°','450°'], answer:'540°',
     hint: 'Pentágono tem 5 lados → (5-2)*180 = 540°.'},

    {shape:'circulo', ask:'Qual a soma dos ângulos internos?', 
     options:['0°','360°','180°','Não se aplica'], answer:'Não se aplica',
     hint: 'Círculo não é polígono, então a soma não se aplica.'},
];
const hintEl = document.getElementById('hint');  // adiciona no topo

function loadQuestion(){
    if(current >= questions.length){
        alert(`Fim do nível ${level}! Pontuação: ${score}`);
        current=0; level++; timer=Math.max(5,15-level);
    }

    const q = questions[current];
    drawShape(q.shape);
    questionEl.innerText = `Fase ${current+1} - ${q.ask}`;
    hintEl.innerText = `Dica: ${q.hint}`; // <<< Mostra a dica

    buttons.forEach((btn,i)=>{
        btn.innerText = q.options[i];  
        btn.className = '';
        btn.disabled = false;

        btn.onclick = ()=>{
            clearInterval(interval);
            buttons.forEach(b=>b.disabled=true);

            if(btn.innerText === q.answer){
                score += 10*level + timer;
                btn.classList.add('correct');
                correctSound.play();
            } else {
                btn.classList.add('wrong');
                wrongSound.play();
            }

            setTimeout(()=>{
                current++;
                scoreEl.innerText=`Pontuação: ${score}`;
                levelEl.innerText=`Nível: ${level}`;
                timer=Math.max(5,15-level);
                loadQuestion();
                startTimer();
            },500);
        }
    });
};