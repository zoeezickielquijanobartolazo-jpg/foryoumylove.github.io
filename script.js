const screens=[...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go)));
const pass=document.getElementById('passcode'), err=document.getElementById('pass-error');
function unlock(){if(pass.value==='122626'){err.textContent='';pass.value='';show('menu')}else{err.textContent='Not quite, try our special date ♡';pass.focus()}}
document.getElementById('unlock').addEventListener('click',unlock);pass.addEventListener('keydown',e=>{if(e.key==='Enter')unlock()});

const notes=[
['A Little Reminder 💌',"I want you to always remember that I'm here for you. Whenever you're ready to talk to me, I'll always be here to listen. I don't want you to suffer alone or keep everything to yourself. You don't have to go through everything on your own because I'm here for you. I will always reassure you whenever you overthink things. You can always come to me, and I'll do my best to make you feel better."],
['My Favorite Memory 🍦',"My favorite memory is the first time we went to church together and hung out afterward. You bought me Cornetto ice cream, and we took pictures of each other using Snapchat and its filters. That moment was so special to me because it was the moment I knew you were going to be the love of my life."],
['Things I Appreciate About You ♡',"I appreciate your effort and time, and how much you care about me and love me. I really, really appreciate how you reassure me and comfort me whenever I get sad. I appreciate how much you care about me and how you always make me feel loved. I really love and appreciate all of it."],
["When We Don't Understand Each Other 🥺","Please, let's fix things whenever we don't understand each other. Please tell me what's wrong because it's not you versus me. It's us versus the problem, and we're going to fix it. I don't want us fighting over small things or big things. I want us to be happy all the time.\n\nBut I also understand that we have problems in our own lives. That's also one of the reasons God brought us together: to help each other through our problems."],
['A Wish for Us 🌷',"I want us to be together until my last breath. I hope that five years from now, we'll still be together, and that we'll stay together forever. I want you to be the love of my life and the man I'll marry because you're the man I've always dreamed of. I really love you so much."]
];
const grid=document.getElementById('notes-grid'), opened=document.getElementById('note-open');
notes.forEach((n,i)=>{const b=document.createElement('button');b.className='note-card';b.innerHTML=`<span>✉</span><strong>${n[0]}</strong><small>tap to unfold ♡</small>`;b.addEventListener('click',()=>{document.getElementById('note-title').textContent=n[0];document.getElementById('note-body').textContent=n[1];grid.classList.add('hidden');opened.classList.remove('hidden')});grid.appendChild(b)});
document.getElementById('close-note').addEventListener('click',()=>{opened.classList.add('hidden');grid.classList.remove('hidden')});
const songs=[['Secret Door','Arctic Monkeys'],['Sanctuary','Joji'],['Wherever You Will Go','The Calling'],['One Last Breath','Creed'],['Sure Thing','Miguel'],['Love','wave to earth'],['If You Want To','beabadoobee'],['Infrunami','Steve Lacy'],['Apple Cider','beabadoobee'],['damned','Miguel']];
const list=document.getElementById('playlist-list');songs.forEach((s,i)=>{const a=document.createElement('a');a.className='song';a.href='https://www.youtube.com/results?search_query='+encodeURIComponent(s[0]+' '+s[1]);a.target='_blank';a.rel='noopener';a.innerHTML=`<span class="song-num">${String(i+1).padStart(2,'0')}</span><span><b>${s[0]}</b><small>${s[1]}</small></span><span style="margin-left:auto">♫</span>`;list.appendChild(a)});

const pageData=[
['The Beginning','the first little pieces of our story',4,'A story that became one of my favorite things.'],
['Little Moments','ordinary days, special because they were ours',5,'A few moments I want to keep forever.'],
['A Letter in Pictures','memories tucked between these pages',3,'Some memories deserve their own little letter.',1],
['Cherry-Red Memories','a page full of the sweetest details',5,'Every little moment has a place here.'],
['Postcards from Us','wish I could visit these moments again',4,'Sending these memories back to you.'],
['The Little Things','the tiny moments mean the most',5,'A little video memory, right in the middle of our book.',2],
['Roses & Keepsakes','pressed flowers and favorite memories',3,'Keeping these close to my heart.'],
['Our Film Journal','snapshots from our days together',5,'If I could, I would replay these days.'],
['Love, in Little Frames','a love letter made of memories',4,'One more moving memory saved in our scrapbook.',3],
['To More Memories','this is only the beginning',5,'Here is to everything still waiting for us.']
];
let page=0;
const pageEl=document.getElementById('scrapbook-page');
function renderPage(){
 const d=pageData[page];document.getElementById('page-count').textContent=`Page ${page+1} of 10`;
 let html=`<span class="scrap-sticker sticker-a">✿</span><span class="scrap-sticker sticker-b">♡</span><span class="scrap-sticker sticker-c">✧</span><span class="scrap-sticker sticker-d">❀</span><h3 class="scrap-title">${d[0]}</h3><p class="scrap-subtitle">${d[1]}</p><div class="collage count-${d[2]}">`;
 for(let i=0;i<d[2];i++){html+=`<div class="polaroid"><div class="photo-placeholder">♡<br>Memory photo ${i+1}</div><label>my favorite moment</label></div>`}
 html+='</div>';
 if(d[3]){html+=`<div class="scrap-video"><div>♡ Video memory ${d[3]} ♡<br><small>Video ${d[3]} goes here</small><br><small>Upload your video file to the website folder to make it playable.</small></div></div>`}
 html+=`<p class="scrap-caption">${d[d.length-1]}</p>`;
 pageEl.innerHTML=html;
}
document.getElementById('prev-page').addEventListener('click',()=>{page=(page+9)%10;renderPage()});
document.getElementById('next-page').addEventListener('click',()=>{page=(page+1)%10;renderPage()});
renderPage();
