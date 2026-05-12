let links = [];
let sites = [];
let currentIndex = 0;
let STR = false;
let DEX = false;
let FAI = false;
let INT = false;
let ARC = false;
let max = 40;
let min = 1;
let n1 = Math.floor(Math.random() * (max - min + 1)) + min;
let n2 = Math.floor(Math.random() * (max - min + 1)) + min;
let eq = Math.random() >= 0.5;
let parser = false;
let move1 = false;
let move2 = false;
let cInfo;

let ToAct = false
function Toolbar(){
    if(ToAct == false){
        document.getElementById(links[0]).innerHTML = "<a href='"+sites[0]+".html'>"+sites[0]+"</a>"
        document.getElementById(links[1]).innerHTML = "<a href='"+sites[1]+".html'>"+sites[1]+"</a>"
        document.getElementById(links[2]).innerHTML = "<a href='"+sites[2]+".html'>"+sites[2]+"</a>"
        document.getElementById(links[3]).innerHTML = "<a href='"+sites[3]+".html'>"+sites[3]+"</a>"
        document.getElementById(links[4]).innerHTML = "<a href='"+sites[4]+".html'>"+sites[4]+"</a>"
        document.getElementById(links[5]).innerHTML = "<a href='"+sites[5]+".html'>"+sites[5]+"</a>"
        ToAct = true
    }else if(ToAct == true){
        document.getElementById(links[0]).innerHTML = ""
        document.getElementById(links[1]).innerHTML = ""
        document.getElementById(links[2]).innerHTML = ""
        document.getElementById(links[3]).innerHTML = ""
        document.getElementById(links[4]).innerHTML = ""
        document.getElementById(links[5]).innerHTML = ""
        ToAct = false
    }
}

function Build(index){
    currentIndex = index
    const newSelect = document.createElement('select');
    const existingSelect = document.querySelector('.IN select');
    if (existingSelect) {
        existingSelect.remove();
    }
    newSelect.id = "Selection"
    newSelect.addEventListener('change', ChangeParagraph);
    STR = DEX = FAI = INT = ARC = false;
    if(currentIndex == 0){
        newSelect.add(new Option('Pure STR', 'PS'))
        newSelect.add(new Option('STR DEX', 'SD'))
        newSelect.add(new Option('STR FAI', 'SF'))
        newSelect.add(new Option('STR INT', 'SI'))
        newSelect.add(new Option('STR ARC', 'SA'))
        document.getElementById("Insert1").appendChild(newSelect)
        STR = true
    }else if(currentIndex == 1){
        newSelect.add(new Option('Pure DEX', 'PD'))
        newSelect.add(new Option('DEX STR', 'SD'))
        newSelect.add(new Option('DEX FAI', 'DF'))
        newSelect.add(new Option('DEX INT', 'DI'))
        newSelect.add(new Option('DEX ARC', 'DA'))
        document.getElementById("Insert2").appendChild(newSelect)
        DEX = true
    }else if(currentIndex == 2){
        newSelect.add(new Option('Pure FAI', 'PF'))
        newSelect.add(new Option('FAI STR', 'SF'))
        newSelect.add(new Option('FAI DEX', 'DF'))
        newSelect.add(new Option('FAI INT', 'FI'))
        newSelect.add(new Option('FAI ARC', 'FA'))
        document.getElementById("Insert3").appendChild(newSelect)
        FAI = true
    }else if(currentIndex == 3){
        newSelect.add(new Option('Pure INT', 'PI'))
        newSelect.add(new Option('INT STR', 'SI'))
        newSelect.add(new Option('INT DEX', 'DI'))
        newSelect.add(new Option('INT FAI', 'FI'))
        newSelect.add(new Option('INT ARC', 'IA'))
        document.getElementById("Insert4").appendChild(newSelect)
        INT = true
    }else if(currentIndex == 4){
        newSelect.add(new Option('Pure ARC', 'PA'))
        newSelect.add(new Option('ARC STR', 'SA'))
        newSelect.add(new Option('ARC DEX', 'DA'))
        newSelect.add(new Option('ARC FAI', 'FA'))
        newSelect.add(new Option('ARC INT', 'IA'))
        document.getElementById("Insert5").appendChild(newSelect)
        ARC = true
    }
    ChangeParagraph()
}
function ChangeParagraph(){
    if(STR||DEX||FAI||INT||ARC){
        const choiceSelect = document.getElementById("Selection")
        if(choiceSelect.value == 'PS'){                     //Pure Builds
            document.getElementById("paragraph").innerHTML = "Pure Strength is a build type for people who like smashing their way throught the game.<br> Pure strength builds are good for: staggering, poise, and damage trades."
        }else if(choiceSelect.value == 'PD'){
            document.getElementById("paragraph").innerHTML = "Pure Dexterity is a build type for people who like punishing enemies for the smallest of windows.<br> Pure Dexterity builds are good for: high burst damage, rapid attacks, and powerful bleed/lightning weapons."
        }else if(choiceSelect.value == 'PF'){
            document.getElementById("paragraph").innerHTML = "Pure Faith is a build type for people who like having a large amount of options and things to try.<br> Pure Faith Builds are good for: Different Damage types, healing and buffing AND good offense AND good defense too boot!"
        }else if(choiceSelect.value == 'PI'){
            document.getElementById("paragraph").innerHTML = "Pure Intelligence is a build type for people who like inflicting ridiculous amounts of damage with as little risk to themselves as possible.<br> Pure Intelligence builds are good for: Extremely high damage, spell combos, and stackable everything!"
        }else if(choiceSelect.value == 'PA'){
            document.getElementById("paragraph").innerHTML = "Pure Arcane is a build type for people who really like setting of status conditions! It should be noted, however, that Pure Arcane is often overshadowed by its hybrid builds.<br> Pure Arcane is good for: procking various different status conditions along with absurd weapon types."
        }else if(choiceSelect.value == 'SD'){              //Hybrids next to eachother
            document.getElementById("paragraph").innerHTML = "Strength Dexterity, often called the quality build, is a build type for late game players who want to continue using a physical build after maxing out one of their stats!<br> Strength Dexterity is good for: Balancing different stats (ie vigor, mind, endurance, strength, and dexterity), using nearly any weapon in the game, and bieng generally balanced overall!"
        }else if(choiceSelect.value == 'DF'){
            document.getElementById("paragraph").innerHTML = "Dexterity Faith is a build type for people who want to skilfully dance around the battlefield with fast spells and weapons! While not having outstanding weapon or seal options, Dexterity Faith makes up for it in sheer speed!<br> Dexterity Faith is good for: Speed, versitility, damage types, decent offense and defense."
        }else if(choiceSelect.value == 'FI'){
            document.getElementById("paragraph").innerHTML = "Faith Intelligence is a build type for people who want to go all out with a versitile spellcasting build! Due to the increadible amount of spells this build can access, you can just about sculpt your build to beat whatever opponent you go up against!<br> Faith Intelligence is good for: Extreme Versitility, Extreme Late Game Damage, and broken spell combos!"
        }else if(choiceSelect.value == 'IA'){
            document.getElementById("paragraph").innerHTML = "Intelligence Arcane is a build type purely for late game thorn sorcerers; unlike most other builds in the game, there is only really that option for this type of build!<br> Intelligence Arcane builds are good for: casting Thorn sorceries while bieng able to inflict status conditions."
        }else if(choiceSelect.value == 'SF'){               //Hybrids two apart
            document.getElementById("paragraph").innerHTML = "Strength Faith is a build type often moved into when Strength players hit around 50-60 Strength! Strength Faith is among the most powerful of the powerful build types in the game!<br> Strength Faith is good for: Buffs combined with crushing damage, good survivability and poise!"
        }else if(choiceSelect.value == 'DI'){
            document.getElementById("paragraph").innerHTML = "Dexterity Intelligence is a build type for people who love the cold! With easily the widest range of S tier weapon options and a damage type sculpted just for this build type, you can't go wrong with this fast and chilling build! Dexterity Intelligence is good for: Ridiculous Weapon options, cold sorceries, speed, and good versitility."
        }else if(choiceSelect.value == 'FA'){
            document.getElementById("paragraph").innerHTML = "Faith Arcane is a build type for players who want to inflict absurd evels of power while retaining all the benifets of a pure arcane and faith build!<br> Faith Arcane is good for: Every damage type, Most powerful Seal, status infliction, ridiculous weapon options, buffs, and more!"
        }else if(choiceSelect.value == 'SI'){                 //Hybrids three apart
            document.getElementById("paragraph").innerHTML = "Strength Intelligence is a build type for players who want to mix the raw damage output of sorceries with the raw damage output and poise breaking machine of strength! This build type includes the most powerful greatswords in the game, and synergizes quite well with gravity sorceries! <br> Strength Intelligence builds are good for: Poise breaking, utility, damage, and some status."
        }else if(choiceSelect.value == 'DA'){
            document.getElementById("paragraph").innerHTML = "Dexterity Arcane is a build type for dexterity players who wish for more power later in the game! While pure Dexterity dips its toes into status infliction, Dexterity Arcane goes headfirst! Dexterity Arcane is good for: Extreme DPS, high damage weapon options, extreme status build up, and more!"
        }else if(choiceSelect.value == 'SA'){                //Hybrids four apart
            document.getElementById("paragraph").innerHTML = "Strength Arcane is build type for people who want to use its seriously broken weapon options! Combining strength and arcane creates an ash of war and status nightmare! Strength Arcane is good for: Poise break, status, Powerful AOE and multi-hit attacks."
        }
    }
}

function parse(){
    let sn1 = n1.toString();
    let sn2 = n2.toString();
    
    if(parser == false){
        if(eq == false){
            document.getElementById("CapSum").innerHTML = "What is the result of the following: "+sn1+" - "+sn2+"."                
        }else if(eq == true){
            document.getElementById("CapSum").innerHTML = "What is the result of the following: "+sn1+" + "+sn2+"."
        }
        parser = true
    }
}
function Submit(){
    const textArea = document.getElementById("Answer");
    const textValue = parseFloat(textArea.value);
    if(eq == false){
        nV = n1-n2;
    }else if(eq == true){
        nV = n1+n2;
    }
    if(nV == textValue){
        alert("Question Successfully Answered")
        move1 = true;
        move()
    }
}
function Accept(){
    alert("Accepted Cookies")
    move2 = true;
    move()
}
function move(){
    if(move1 == true && move2 == true){
        setTimeout(function(){
            window.location.href = "Index.html";
        }, 1000);
    }
}

function textarea(index){
    currentIndex = index
    const newTextarea = document.createElement('textarea');
    const existingArea = document.getElementById('dynamicTextArea')
    if (existingArea) {
        existingArea.remove();
    }
        newTextarea.rows = 5;
        newTextarea.cols = 40;
        newTextarea.placeholder = 'Whats wrong with the Info...';
        newTextarea.id = 'dynamicTextArea';
        newTextarea.name = 'userComment';
    if(currentIndex == 0){
        newTextarea.placeholder = 'Whats wrong with the Info...';
        cInfo = true;
    }else if(currentIndex == 1){
        newTextarea.placeholder = 'Enter your problems here...';
        cInfo = false;
    }
    document.getElementById("area").appendChild(newTextarea)
}
function SubmitEvenT(){
    alert("Submitted!")
    document.getElementById("name").value = ""
    document.getElementById("email").value = ""
    document.getElementById("Info").value = ""
    const existingArea = document.getElementById('dynamicTextArea')
    if (existingArea) {
        existingArea.remove();
    }
}

function Sorcery(){
    const icon = document.getElementById("SorcerySel");
    const img = document.getElementById("SrcIMG");
    img.src = icon.value;
    if(icon.value=="Pictures/Spells/Glintstone.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Glintstone Sorcery is the generic spell type that includes a mountain of useful spells, but little in the way of buffs."
        icon.style.backgroundColor = "aliceblue"
    }else if(icon.value=="Pictures/Spells/Carian.png"){
        document.getElementById("SrcParagraph").innerHTML = "Carian Sword Sorcery is the generic go to for physical attack spells, and contains some of the most useful close combat sorceries in the game!"
        icon.style.backgroundColor = "rgb(119, 114, 255)"
    }else if(icon.value=="Pictures/Spells/Gravity.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Gravity Sorcery is extremely easy to pick up, easy to use, and scales extremely well into the late game! Not only that, but it is very easy to get buffs for this spell type, and can output massive amounts of damage!"
        icon.style.backgroundColor = "rgba(186, 117, 223, 1)"
    }else if(icon.value=="Pictures/Spells/Full_Moon.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Full Moon Sorcery only contains three spells, but every single one of those spells is super powerful! Because of their exclusivity, it is also very easy to buff this spell type as well! However, its better to simply put one of these spells into your moveset than all of them."
        icon.style.backgroundColor = "rgba(95, 155, 194, 1)"
    }else if(icon.value=="Pictures/Spells/Death.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Death Sorcery is an extremely strange spell type, mostly filled with buggy, outclassed, or terrible spells; however, there are some diamonds in the rough! These spells can be buffed quite well, despite the spells themselves bieng sub-optimal."
        icon.style.backgroundColor = "rgba(116, 113, 104, 1)"
    }else if(icon.value=="Pictures/Spells/Magma.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Mt. Gelmir Sorcery is a breath of fresh air from the other blue sorceries, with some of the most unique spells in the game! Not only that, but this spell type can be buffed into the sun!"
        icon.style.backgroundColor = "rgba(241, 129, 74, 1)"
    }else if(icon.value=="Pictures/Spells/Thorn.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Thorn sorcery is a uniquely limited spell type, with a lot of the spells inside it outclassing one another; however, its focus on blood loss increases its buffability tenfold! Here is the only method through which ARC/INT becomes a good build type!"
        icon.style.backgroundColor = "rgba(224, 87, 156, 1)"
    }else if(icon.value=="Pictures/Spells/Night.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Sellian Sorcery is home to a small range of damage and support spells. While its support spells are gimiky at best, Night Sorcery shines most with its supremely powerful damage spells that outclass all others in sheer power and buffs!"
        icon.style.backgroundColor = "rgba(70, 58, 161, 1)"
    }else if(icon.value=="Pictures/Spells/Primeval.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Primeval Sorcery contains only three spells, each of them fulfil a uniquely powerful niche that makes them nigh auto includes in any spellcasting build that can run them! The trade off for their sheer power, however, is that the INT requirments required to use them are out of this world!"
        icon.style.backgroundColor = "rgba(186, 204, 206, 1)"
    }
}

function Incantation(){
    const icon = document.getElementById("IncantSel");
    const img = document.getElementById("SrcIMG")
    img.src = icon.value
    if(icon.value=="Pictures/Spells/Erdtree.webp"){
        document.getElementById("SrcParagraph").innerHTML = "Erdtree Incantations contain all of the healing spells in the game, along with some other generically useful spells!"
        icon.style.backgroundColor = "rgb(255, 230, 69)"
    }else if(icon.value=="Pictures/Spells/Bestial.jpg"){
        document.getElementById("SrcParagraph").innerHTML = "Bestial Incantations have extremely low FAI requirments and work well with strength builds!"
        icon.style.backgroundColor = "rgba(178, 166, 143, 1)"
    }else if(icon.value=="Pictures/Spells/Dragon_Cult.webp"){
        document.getElementById("SrcParagraph").innerHTML = "Dragon Cult Incantaitions pack a selection of the strongest spells in the game! All of them gain extra power if you have high DEX, and the lightning damage type is so useful that any FAI build type should run at least one of these spells!"
        icon.style.backgroundColor = "rgba(255, 241, 183, 1)"
    }else if(icon.value=="Pictures/Spells/Fire_Monk.png"){
        document.getElementById("SrcParagraph").innerHTML = "Fire Monk Incantations contain a variety of poweful buffs and low cost attack spells! This Incant type can be used in many, many different builds, making it very flexible!"
        icon.style.backgroundColor = "rgba(178, 79, 79, 1)"
    }else if(icon.value=="Pictures/Spells/Golden_Order.webp"){
        document.getElementById("SrcParagraph").innerHTML = "Golden Order Incantations have high INT requirements, but contain a large amount of support spells, with relatively few attack spells. However, those said attack spells are the most FP effecient spells in the game!"
        icon.style.backgroundColor = "rgba(255, 237, 120, 1)"
    }else if(icon.value=="Pictures/Spells/God_Slayer.webp"){
        document.getElementById("SrcParagraph").innerHTML = "God Slayer Incantations is a very late game Incantation Type, but contain such a level of firepower that they level any boss in your way!"
        icon.style.backgroundColor = "rgba(180, 180, 180, 1)"
    }else if(icon.value=="Pictures/Spells/Blood_Flame.png"){
        document.getElementById("SrcParagraph").innerHTML = "Blood Flame Incantations are relatively average among incantation types, but they contain both blood and fire status effects, making it a viable build to play with!"
        icon.style.backgroundColor = "rgba(255, 81, 81, 1)"
    }else if(icon.value=="Pictures/Spells/Fire_Giant.png"){
        document.getElementById("SrcParagraph").innerHTML = "Fire Giant Incantations are obtained later on in the game, but they expand upon Fire Monk spells with their extremely powerful attacks! Like Dragon Cult Incantations, they scale off another stat beyond FAI: STR!"
        icon.style.backgroundColor = "rgba(255, 135, 37, 1)"
    }else if(icon.value=="Pictures/Spells/Frenzied_Flame.png"){
        document.getElementById("SrcParagraph").innerHTML = "Frenzied Flame Incantations are a strange Incant Type that contain a variaty of very useful buff and attack spells, all of which do crazy damage against huminoid enemies. It could be said that the Flame of Frenzy incantations are best in PVP!"
        icon.style.backgroundColor = "rgba(255, 213, 0, 1)"
    }else if(icon.value=="Pictures/Spells/dragon_communion.png"){
        document.getElementById("SrcParagraph").innerHTML = "Dragon Communion Incantations are spells that take a long time to set off, in exchange for easily the highest damage and AOE attacks in the game! They have high ARC requirments and easily the highest variation of damage types of any spell type in the game!"
        icon.style.backgroundColor = "rgba(191, 53, 53, 1)"
    }
}

