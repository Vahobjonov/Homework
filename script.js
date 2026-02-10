var type = prompt("Ismingizni kiriting").trim();
if (type === "") {   
  alert("Ismingizni kiritmadingiz")
}else{
    type = type.trim();
    if(type.length < 3){
        alert("Ismni Uzunroq qiling")
    } else{
        alert("Salom" + " " + type)

        var ins = prompt("Nima uchun institutga kirishni xohlaysiz")
        if (ins && ins.trim() !== "")
            var Ozgartirish = ins.replace(/universitet/gi, "alicode")
               alert("Natija: " + natija);

        }
  }