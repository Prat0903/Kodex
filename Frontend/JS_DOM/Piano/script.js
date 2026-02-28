var body = document.body
var audio = new Audio()

var keyobj = {
    q: '28.mp3',
    w: '29.mp3',
    e: '30.mp3',
    r: '31.mp3',
    t: '32.mp3',
    y: '33.mp3',
    u: '34.mp3',
    i: '35.mp3',
    o: '36.mp3',
    p: '37.mp3',
    a: '38.mp3',
    s: '39.mp3',
    d: '40.mp3',
    f: '41.mp3',
    g: '42.mp3',
    h: '43.mp3',
    j: '44.mp3',
    k: '45.mp3',
    l: '46.mp3',
    z: '47.mp3',
    x: '48.mp3',
    c: '49.mp3',
    v: '50.mp3',
    b: '51.mp3',
    n: '52.mp3',
    m: '53.mp3',
}

body.addEventListener('keydown', function (dets) {
    var file = keyobj[dets.key.toLowerCase()]

    if (file) {
        audio.src = `./audio/${file}`
        audio.currentTime = 0
        audio.play()
    }
})
