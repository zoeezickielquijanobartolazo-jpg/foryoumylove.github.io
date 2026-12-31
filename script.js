document.addEventListener("DOMContentLoaded", () => {
  const PASSWORD = "122626";
  const passwordScreen = document.getElementById("passwordScreen");
  const welcomeScreen = document.getElementById("welcomeScreen");
  const mainSite = document.getElementById("mainSite");
  const passwordInput = document.getElementById("passwordInput");
  const passwordError = document.getElementById("passwordError");

  function unlock() {
    if (passwordInput.value.trim() !== PASSWORD) {
      passwordError.textContent = "Not quite — try our special date again ♡";
      passwordInput.value = "";
      passwordInput.focus();
      return;
    }
    passwordScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");
  }
  document.getElementById("unlockButton").addEventListener("click", unlock);
  passwordInput.addEventListener("keydown", e => { if (e.key === "Enter") unlock(); });
  document.getElementById("enterSiteButton").addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
    mainSite.classList.remove("hidden");
    showSection("letter");
  });

  const menuButtons = [...document.querySelectorAll(".menu-card")];
  const sections = [...document.querySelectorAll(".content-section")];
  function showSection(name) {
    menuButtons.forEach(b => b.classList.toggle("active", b.dataset.section === name));
    sections.forEach(s => s.classList.toggle("active", s.id === `section-${name}`));
    document.getElementById(`section-${name}`).scrollIntoView({behavior:"smooth", block:"start"});
  }
  menuButtons.forEach(button => button.addEventListener("click", () => showSection(button.dataset.section)));

  const notes = [
    {title:"A Little Reminder 💌", text:"I want you to always remember that I'm here for you. Whenever you're ready to talk to me, I'll always be here to listen. I don't want you to suffer alone or keep everything to yourself. You don't have to go through everything on your own because I'm here for you. I will always reassure you whenever you overthink things. You can always come to me, and I'll do my best to make you feel better."},
    {title:"My Favorite Memory 🍦", text:"My favorite memory is the first time we went to church together and hung out afterward. You bought me Cornetto ice cream, and we took pictures of each other using Snapchat and its filters. That moment was so special to me because it was the moment I knew you were going to be the love of my life."},
    {title:"Things I Appreciate About You ♡", text:"I appreciate your effort and time, and how much you care about me and love me. I really, really appreciate how you reassure me and comfort me whenever I get sad. I appreciate how much you care about me and how you always make me feel loved. I really love and appreciate all of it."},
    {title:"When We Don't Understand Each Other 🥺", text:"Please, let's fix things whenever we don't understand each other. Please tell me what's wrong because it's not you versus me. It's us versus the problem, and we're going to fix it. I don't want us fighting over small things or big things. I want us to be happy all the time.\\n\\nBut I also understand that we have problems in our own lives. That's also one of the reasons God brought us together: to help each other through our problems."},
    {title:"A Wish for Us 🌷", text:"I want us to be together until my last breath. I hope that five years from now, we'll still be together, and that we'll stay together forever. I want you to be the love of my life and the man I'll marry because you're the man I've always dreamed of. I really love you so much."}
  ];
  const notesGrid = document.getElementById("notesGrid");
  const noteReader = document.getElementById("noteReader");
  notes.forEach((note, index) => {
    const button = document.createElement("button");
    button.className = "note-card";
    button.innerHTML = `<span class="mini-seal">A</span><strong>${note.title}</strong><small>tap to unfold ♡</small>`;
    button.addEventListener("click", () => {
      document.getElementById("readerTitle").textContent = note.title;
      document.getElementById("readerText").textContent = note.text;
      notesGrid.classList.add("hidden");
      noteReader.classList.remove("hidden");
    });
    notesGrid.appendChild(button);
  });
  document.getElementById("closeNote").addEventListener("click", () => {
    noteReader.classList.add("hidden");
    notesGrid.classList.remove("hidden");
  });

  const songs = [
    ["Secret Door","Arctic Monkeys"],["Sanctuary","Joji"],["Wherever You Will Go","The Calling"],
    ["One Last Breath","Creed"],["Sure Thing","Miguel"],["Love","wave to earth"],
    ["If You Want To","beabadoobee"],["Infrunami","Steve Lacy"],["Apple Cider","beabadoobee"],["damned","Miguel"]
  ];
  const songList = document.getElementById("songList");
  songs.forEach(([title, artist], i) => {
    const row = document.createElement("div");
    row.className = "song-row";
    const search = encodeURIComponent(`${title} ${artist} official audio`);
    row.innerHTML = `<span class="song-number">${String(i+1).padStart(2,"0")}</span><div class="song-meta"><strong>${title}</strong><span>${artist}</span></div><a class="song-open" href="https://www.youtube.com/results?search_query=${search}" target="_blank" rel="noopener">Find song ↗</a>`;
    songList.appendChild(row);
  });

  const pages = [...document.querySelectorAll(".album-page")];
  let page = 0;
  const pageCount = document.getElementById("pageCount");
  function updatePage(direction) {
    const old = page;
    page = Math.max(0, Math.min(pages.length - 1, page + direction));
    if (old === page) return;
    pages[old].classList.remove("current-page");
    pages[old].classList.add("turn-away");
    pages[page].classList.remove("turn-away");
    pages[page].classList.add("current-page");
    pageCount.textContent = `Page ${page + 1} of ${pages.length}`;
  }
  document.getElementById("prevPage").addEventListener("click", () => updatePage(-1));
  document.getElementById("nextPage").addEventListener("click", () => updatePage(1));
  let touchStartX = 0;
  document.getElementById("album").addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, {passive:true});
  document.getElementById("album").addEventListener("touchend", e => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 45) updatePage(delta < 0 ? 1 : -1);
  }, {passive:true});
});