function getPredictions(){
    const rounds = ["1308-2x","1308-4x","1308-6x","1308-8x","1308-10x"];
    const shuffled = rounds.sort(() => 0.5 - Math.random());
    const display = shuffled.slice(0,5)
                    .map(r => '<div class="prediction">'+r+'</div>')
                    .join('');
    document.getElementById('predictions').innerHTML = display;
}

function openWhatsApp(){
    window.open("https://chat.whatsapp.com/0029Vb7QQeOL7UVd8uOblZ0V", "_blank");
}