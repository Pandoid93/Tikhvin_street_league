const SCRIPT_URL = "ВСТАВЬ_GOOGLE_SCRIPT_URL";

function initPlayers(){
  const container = document.getElementById("players");
  if(!container) return;

  for(let i=1;i<=10;i++){
    const div=document.createElement("div");
    div.className="player-row";
    div.innerHTML=`
      <input class="input name" placeholder="Игрок ${i}">
      <input class="input birth" placeholder="Дата рождения">
      <input class="input number" placeholder="№">
    `;
    container.appendChild(div);
  }
}

function send(){
  const players=[];
  document.querySelectorAll(".player-row").forEach(row=>{
    players.push({
      name:row.querySelector(".name").value,
      birth:row.querySelector(".birth").value,
      number:row.querySelector(".number").value
    });
  });

  const data={
    team:team.value,
    captain:captain.value,
    city:city.value,
    phone:phone.value,
    email:email.value,
    players:players
  };

  fetch(SCRIPT_URL,{
    method:"POST",
    body:JSON.stringify(data)
  })
  .then(()=>alert("🔥 Заявка отправлена"))
}
