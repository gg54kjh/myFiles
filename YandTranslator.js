var SEL = getSelection(), sel, l, t, d = document.activeElement;
console.log(document.body.attributes);
var lang = document.body.getAttribute('langu');
if (d.matches('textarea, input')) {
  l = window.scrollX + 1;
  t = window.scrollY + 1; 
  sel = d.value.substring(d.selectionStart, d.selectionEnd);
}
else {
  var ra = SEL.getRangeAt(0);
  l = ra.getBoundingClientRect().right + 1;
  t = ra.getBoundingClientRect().top + window.scrollY - 30;
  sel = SEL.toString();
}
if (sel.match(/[a-zA-Z]/)) var url =
 "https://dictionary.yandex.net/api/v1/dicservice/lookup?key=dict.1.1.20180725T204509Z.23bef2c1067310de.1932a8038d438ba74c77c89944d9402d7ee89c43&lang="  +lang+  "-ru&text=" +  sel;

if(sel.match(/[а-яёА-ЯЁ]/) ) url =
   "https://dictionary.yandex.net/api/v1/dicservice/lookup?key=dict.1.1.20180725T204509Z.23bef2c1067310de.1932a8038d438ba74c77c89944d9402d7ee89c43&lang=ru-"  +lang+  "&text=" + sel;

var sp = document.body.appendChild(document.createElement("span"));
sp.className = "mydiv_class";
sp.ondblclick = function() {this.remove()};
sp.style.cssText =
   "position:absolute;background:azure;z-index:20000;color:black;top:" + t + "px;left:" + l +
   "px;padding:4px 8px 6px 10px;max-width:500px";
fetch(url)
 .then( async (response) => {
    let ip = await response.text();
    if (ip.includes('code="200"><head /></DicResult>')) {
        sp.innerHTML = "<b>Not found</b>";   return
    }
    let pron = ip.match(/ts=\"(.*?)\">/),
        PRON = pron ? pron[1] : "",
        results = ip.matchAll(/fr=.+?<text>(.*?)<\/text>/g),
        arrRes = [];
    for (var res of results) {
      arrRes.push(res[1]) 
    }
    sp.innerHTML="<b>&nbsp;[ " + PRON + " ]</b><br>" +arrRes.join(', ')       
});   
 document.body.onmousedown = function(j) {
    if (j.target != sp){sp.remove(); document.querySelector('#yandTrans')?.remove();document.body.onmousedown = ""}
 }
