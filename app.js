const destinations = [
{id:1,name:"Comic Book Plus",country:"United States",flag:"🇺🇸",category:"Classic",type:"Public-domain archive",access:"Free archive",url:"https://comicbookplus.com/",description:"Golden and Silver Age comics, strips, pulps and vintage magazines.",initials:"CB",color:"#ffd166"},
{id:2,name:"Digital Comic Museum",country:"United States",flag:"🇺🇸",category:"Classic",type:"Public-domain archive",access:"Free archive",url:"https://digitalcomicmuseum.com/",description:"A volunteer-curated archive of verified public-domain Golden Age comics.",initials:"DC",color:"#ff8d70"},
{id:3,name:"Internet Archive — Comics",country:"Global archive",flag:"🌐",category:"Classic",type:"Digital library",access:"Item-dependent",url:"https://archive.org/details/comics",description:"Digitized comic books and historical collections; lending and rights vary by item.",initials:"IA",color:"#9bd6c2"},
{id:4,name:"Library of Congress Webcomics",country:"United States",flag:"🇺🇸",category:"Classic",type:"National archive",access:"Free archive",url:"https://www.loc.gov/collections/webcomics-web-archive/about-this-collection/",description:"A preserved collection of notable webcomics and born-digital comic art.",initials:"LOC",color:"#b9a4ed"},
{id:5,name:"GoComics",country:"United States",flag:"🇺🇸",category:"Webcomics",type:"Comic strips",access:"Free + premium",url:"https://www.gocomics.com/",description:"Daily newspaper-style strips, humor, and beloved syndicated characters.",initials:"GO",color:"#f6b5d0"},
{id:6,name:"Comics Kingdom",country:"United States",flag:"🇺🇸",category:"Webcomics",type:"Comic strips",access:"Free + premium",url:"https://comicskingdom.com/",description:"Syndicated newspaper comics and classic cartoon strips.",initials:"CK",color:"#9bc7f3"},
{id:7,name:"WEBTOON",country:"South Korea",flag:"🇰🇷",category:"Webcomics",type:"Webtoon platform",access:"Free + paid episodes",url:"https://www.webtoons.com/en/",description:"Global creator platform for vertical-scroll comics and Korean webtoons.",initials:"WT",color:"#8fe0a9"},
{id:8,name:"Tappytoon",country:"South Korea",flag:"🇰🇷",category:"Manga",type:"Manhwa platform",access:"Free samples + paid",url:"https://www.tappytoon.com/",description:"Licensed Korean comics and novels, with selected free episodes.",initials:"TP",color:"#f5a6c7"},
{id:9,name:"Manta",country:"South Korea",flag:"🇰🇷",category:"Manga",type:"Manhwa platform",access:"Free samples + paid",url:"https://manta.net/",description:"Official digital home for romance, fantasy and other Korean comics.",initials:"MA",color:"#a9a3f2"},
{id:10,name:"Comikey",country:"Japan / Global",flag:"🇯🇵",category:"Manga",type:"Licensed manga platform",access:"Selected free chapters",url:"https://comikey.com/",description:"Licensed manga, manhwa and webcomics from international publishers.",initials:"CO",color:"#f5bd7d"},
{id:11,name:"MANGA Plus by SHUEISHA",country:"Japan",flag:"🇯🇵",category:"Manga",type:"Official manga publisher",access:"Selected chapters free",url:"https://mangaplus.shueisha.co.jp/",description:"Official Shueisha manga chapters, including many current releases.",initials:"MP",color:"#f18e75"},
{id:12,name:"VIZ / Shonen Jump",country:"Japan / United States",flag:"🇯🇵",category:"Manga",type:"Official manga publisher",access:"Free chapters + paid",url:"https://www.viz.com/shonenjump",description:"Official English Shonen Jump chapters and manga previews.",initials:"VIZ",color:"#9bc7f3"},
{id:13,name:"K MANGA",country:"Japan",flag:"🇯🇵",category:"Manga",type:"Official manga publisher",access:"Selected free chapters",url:"https://kmanga.kodansha.com/",description:"Kodansha's official manga reading service; availability varies by region.",initials:"KM",color:"#f4a9a0"},
{id:14,name:"Manga UP! Global",country:"Japan",flag:"🇯🇵",category:"Manga",type:"Official manga publisher",access:"Free points + paid",url:"https://global.manga-up.com/",description:"Square Enix manga in English, with title-specific free reading options.",initials:"MU",color:"#b9a4ed"},
{id:15,name:"ComicWalker / Kadocomi",country:"Japan",flag:"🇯🇵",category:"Manga",type:"Japanese manga platform",access:"Free chapters vary",url:"https://comic-walker.com/",description:"Japanese manga and serialized comics from KADOKAWA.",initials:"CW",color:"#f3d07d"},
{id:16,name:"Comic DAYS",country:"Japan",flag:"🇯🇵",category:"Manga",type:"Japanese manga platform",access:"Free samples + paid",url:"https://comic-days.com/",description:"Kodansha's Japanese digital manga magazine and serialization platform.",initials:"CD",color:"#8ed9c6"},
{id:17,name:"GlobalComix",country:"Global",flag:"🌐",category:"Webcomics",type:"Independent comics",access:"Free titles + paid",url:"https://globalcomix.com/",description:"A large digital comics platform for indie creators and publishers.",initials:"GC",color:"#f3b17e"},
{id:18,name:"Europe Comics",country:"Europe",flag:"🇪🇺",category:"Europe",type:"European graphic novels",access:"Free samples + paid",url:"https://www.europecomics.com/",description:"European comics and graphic novels from publishers across the continent.",initials:"EU",color:"#9cb7f5"},
{id:19,name:"Panel Syndicate",country:"Spain / Global",flag:"🇪🇸",category:"Europe",type:"Creator-owned comics",access:"Pay what you want",url:"https://panelsyndicate.com/",description:"Independent digital comics with pay-what-you-want releases on selected works.",initials:"PS",color:"#f1a3a3"},
{id:20,name:"Hiveworks",country:"International",flag:"🌍",category:"Webcomics",type:"Independent webcomics",access:"Free to read varies",url:"https://hiveworkscomics.com/",description:"A collective of independent webcomic creators and original series.",initials:"HW",color:"#a6d9a9"},
{id:21,name:"The Duck Webcomics",country:"International",flag:"🌍",category:"Webcomics",type:"Independent webcomics",access:"Free to read varies",url:"https://www.theduckwebcomics.com/",description:"Community platform hosting independent comics from creators worldwide.",initials:"DU",color:"#e4b2ed"},
{id:22,name:"NamiComi",country:"Global",flag:"🌐",category:"Manga",type:"Creator publishing platform",access:"Free titles vary",url:"https://namicomi.com/",description:"Discover manga and comics from independent creators around the world.",initials:"NA",color:"#f5b6a0"},
{id:23,name:"Marvel Comics",country:"United States",flag:"🇺🇸",category:"Publishers",type:"Official publisher",access:"Previews + selected free",url:"https://www.marvel.com/comics",description:"Official Marvel comic catalog, previews and selected promotional reading.",initials:"M",color:"#ef7777"},
{id:24,name:"DC Comics",country:"United States",flag:"🇺🇸",category:"Publishers",type:"Official publisher",access:"Previews + selected free",url:"https://www.dc.com/comics",description:"Official DC comic catalog, character stories and selected digital content.",initials:"DC",color:"#9eb8f5"},
{id:25,name:"Dark Horse Comics",country:"United States",flag:"🇺🇸",category:"Publishers",type:"Official publisher",access:"Previews + selected free",url:"https://www.darkhorse.com/Comics",description:"Publisher catalog with selected previews and digital comic releases.",initials:"DH",color:"#d7bd8d"},
{id:26,name:"Image Comics",country:"United States",flag:"🇺🇸",category:"Publishers",type:"Official publisher",access:"Free first issues vary",url:"https://imagecomics.com/comics",description:"Creator-owned comics, series catalogs and selected first-issue previews.",initials:"IC",color:"#f0a3a0"},
{id:27,name:"Archie Comics",country:"United States",flag:"🇺🇸",category:"Publishers",type:"Official publisher",access:"Previews + paid",url:"https://archiecomics.com/",description:"The official home of Archie, Betty, Veronica and classic teen comics.",initials:"AC",color:"#f5c76e"},
{id:28,name:"Tintin",country:"Belgium / France",flag:"🇧🇪",category:"Europe",type:"European comic series",access:"Official previews + books",url:"https://www.tintin.com/en",description:"Explore the world of Tintin, its albums, characters and official publications.",initials:"TI",color:"#8fc9e6"},
{id:29,name:"Spirou",country:"Belgium",flag:"🇧🇪",category:"Europe",type:"Comic magazine",access:"Magazine + previews",url:"https://www.spirou.com/",description:"The official home of Spirou magazine and its Belgian-French comic universe.",initials:"SP",color:"#f2a2a2"},
{id:30,name:"Amar Chitra Katha",country:"India",flag:"🇮🇳",category:"Publishers",type:"Indian comic publisher",access:"Selected stories + paid",url:"https://www.amarchitrakatha.com/",description:"Indian illustrated stories, mythology, history and classic comic titles.",initials:"ACK",color:"#e8b66d"}
];

const grid=document.getElementById("card-grid"), search=document.getElementById("search"), count=document.getElementById("result-count"), empty=document.getElementById("empty-state"), resetSearch=document.getElementById("reset-search");
let activeFilter="All";
function render(){
 const q=search.value.trim().toLowerCase();
 const list=destinations.filter(d=>(activeFilter==="All"||d.category===activeFilter)&&[d.name,d.country,d.description,d.type,d.access].join(" ").toLowerCase().includes(q));
 count.textContent=list.length;
 grid.innerHTML=list.map(d=>`<article class="destination-card">
  <div class="card-top"><div class="site-icon" style="--icon:${d.color}">${d.initials}</div><span class="country">${d.flag} ${d.country}</span></div>
  <h3>${d.name}</h3><p class="description">${d.description}</p>
  <div class="card-meta"><span class="category-tag">${d.type}</span><span class="access-tag ${/paid|premium|item|book|magazine/i.test(d.access)?"limited":""}">${d.access}</span></div>
  <div class="card-actions"><button class="read-button" data-read="${d.id}">Read here ↗</button><a class="visit-button" href="${d.url}" target="_blank" rel="noopener noreferrer">Visit website ↗</a></div>
 </article>`).join("");
 empty.hidden=list.length!==0;grid.hidden=list.length===0;
 resetSearch.hidden=search.value.length===0;
 document.querySelectorAll("[data-read]").forEach(b=>b.addEventListener("click",()=>openReader(Number(b.dataset.read))));
}
function openReader(id){
 const d=destinations.find(x=>x.id===id);if(!d)return;
 document.getElementById("reader-placeholder").hidden=true;
 document.getElementById("reader-active").hidden=false;
 document.getElementById("reader-title").textContent=d.name;
 document.getElementById("reader-status").textContent=`Opening ${d.name}. If the panel remains blank, the publisher may block embedded viewing; use the official-site link above.`;
 document.getElementById("reader-external").href=d.url;
 document.getElementById("fallback-link").href=d.url;
 const frame=document.getElementById("reader-frame");frame.src=d.url;
 document.getElementById("reader").scrollIntoView({behavior:"smooth"});
}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
search.addEventListener("input",render);
resetSearch.addEventListener("click",()=>{search.value="";render();search.focus()});
document.getElementById("clear-search").addEventListener("click",()=>{search.value="";activeFilter="All";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));render()});
document.getElementById("reader-close").addEventListener("click",()=>{document.getElementById("reader-active").hidden=true;document.getElementById("reader-placeholder").hidden=false;document.getElementById("reader-frame").src="about:blank";document.getElementById("reader-external").href="#";document.getElementById("fallback-link").href="#";document.getElementById("reader-title").textContent="Reader";document.getElementById("reader-status").textContent="Select a destination to open its official website here."});
document.addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement!==search&&document.activeElement.tagName!=="INPUT"){e.preventDefault();search.focus()}if(e.key==="Escape"&&!document.getElementById("reader-active").hidden)document.getElementById("reader-close").click()});
document.getElementById("year").textContent=new Date().getFullYear();
render();