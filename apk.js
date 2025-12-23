while (true) {
    let p = prompt('Masukkan pilihanmu (gajah/orang/semut)');
    
    let com = Math.random();
    
    if (com < 0.34) {
        com = 'gajah';
    } else if (com < 0.67) {
        com = 'orang';
    } else {
        com = 'semut';
    }
    
    let hasil = '';
    if (p == com) {
        hasil = 'SERI';
    } else if (p == 'gajah') {
        hasil = (com == 'orang') ? 'MENANG' : 'KALAH';
    } else if (p == 'semut') {
        hasil = (com == 'gajah') ? 'MENANG' : 'KALAH';
    } else if (p == 'orang') {
        hasil = (com == 'semut') ? 'MENANG' : 'KALAH';
    } else {
        hasil = 'TIDAK VALID';
    }
    
    alert('Anda: ' + p + ' | COM: ' + com + ' | Hasilnya: ' + hasil);
    
    let lagi = confirm('Main lagi?');
    if (!lagi) {
        break;
    }
}