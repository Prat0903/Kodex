var characters = [
    {
        characterName: "Rick Grimes",
        actor: "Andrew Lincoln",
        image: "https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/09/26/16/the-walking-dead-rick-blood.jpg?quality=75&width=640&crop=3%3A2%2Csmart&auto=webp",
        totalKills: 54,
        affiliation: "Alexandria Safe-Zone",
        status: "Alive",
        firstAppearance: "Season 1, Episode 1",
        weaponOfChoice: "Colt Python Revolver",
        role: "Leader"
    },
    {
        characterName: "Daryl Dixon",
        actor: "Norman Reedus",
        image: "https://www.hollywoodreporter.com/wp-content/uploads/2016/10/twd_-_s06_-_e614_-_norman_reedus_-_still_-_h_-_2016.jpg?w=1296&h=730&crop=1",
        totalKills: 63,
        affiliation: "Alexandria Safe-Zone",
        status: "Alive",
        firstAppearance: "Season 1, Episode 3",
        weaponOfChoice: "Crossbow",
        role: "Hunter/Scout"
    },
    {
        characterName: "Michonne",
        actor: "Danai Gurira",
        image: "https://resize-elle.ladmedia.fr/rcrop/638,,forcex/img/var/plain_site/storage/images/people/la-vie-des-people/news/the-walking-dead-a-quoi-ressemblent-les-acteurs-en-vrai/michonne/53959886-1-fre-FR/Michonne.jpg",
        totalKills: 50,
        affiliation: "Alexandria Safe-Zone",
        status: "Alive",
        firstAppearance: "Season 2, Episode 13",
        weaponOfChoice: "Katana",
        role: "Warrior"
    },
    {
        characterName: "Glenn Rhee",
        actor: "Steven Yeun",
        image: "https://static0.srcdn.com/wordpress/wp-content/uploads/2025/06/steven-yeun-s-favorite-walking-dead-episode-told-me-glenn-best-character.jpg?w=1600&h=900&fit=crop",
        totalKills: 25,
        affiliation: "Alexandria Safe-Zone",
        status: "Deceased",
        firstAppearance: "Season 1, Episode 1",
        weaponOfChoice: "Handgun",
        role: "Supply Runner"
    },
    {
        characterName: "Negan",
        actor: "Jeffrey Dean Morgan",
        image: "https://static01.nyt.com/images/2016/04/04/arts/04dead3/04dead3-superJumbo.jpg",
        totalKills: 32,
        affiliation: "The Saviors",
        status: "Alive",
        firstAppearance: "Season 6, Episode 16",
        weaponOfChoice: "Baseball Bat (Lucille)",
        role: "Antagonist Leader"
    },
    {
        characterName: "Carol Peletier",
        actor: "Melissa McBride",
        image: "https://imageio.forbes.com/blogs-images/insertcoin/files/2015/10/carol.jpg?format=jpg&height=900&width=1600&fit=bounds",
        totalKills: 46,
        affiliation: "Alexandria Safe-Zone",
        status: "Alive",
        firstAppearance: "Season 1, Episode 1",
        weaponOfChoice: "Knife",
        role: "Strategist"
    },
    {
        characterName: "Maggie Greene",
        actor: "Lauren Cohan",
        image: "https://preview.redd.it/whats-the-general-consensus-on-maggie-greene-rhees-character-v0-3dkcn3m7ps4b1.jpg?width=640&crop=smart&auto=webp&s=4dc4c59370aa629bca69c0ee3f8dea63b43432df",
        totalKills: 21,
        affiliation: "Hilltop Colony",
        status: "Alive",
        firstAppearance: "Season 2, Episode 2",
        weaponOfChoice: "Rifle",
        role: "Leader"
    },
    {
        characterName: "Carl Grimes",
        actor: "Chandler Riggs",
        image: "https://i.namu.wiki/i/qlCQlcX4GZD0RCDNi7QlI1YgUOsux60meQQFRz4u0SaT_H_ZnkGVfU6ezyT6CjI9wf4f-pbdqJm70YwqBQ-Shw.webp",
        totalKills: 17,
        affiliation: "Alexandria Safe-Zone",
        status: "Deceased",
        firstAppearance: "Season 1, Episode 1",
        weaponOfChoice: "Handgun",
        role: "Survivor"
    },
    {
        characterName: "The Governor",
        actor: "David Morrissey",
        image: "https://static0.cbrimages.com/wordpress/wp-content/uploads/2018/09/TWDs-The-Governor.jpg?w=1200&h=675&fit=crop",
        totalKills: 20,
        affiliation: "Woodbury",
        status: "Deceased",
        firstAppearance: "Season 3, Episode 3",
        weaponOfChoice: "Pistol",
        role: "Antagonist Leader"
    },
    {
        characterName: "Shane Walsh",
        actor: "Jon Bernthal",
        image: "https://miro.medium.com/v2/resize:fit:1400/0*E4zzrZyqZxjOaE1z.jpg",
        totalKills: 18,
        affiliation: "Atlanta Camp",
        status: "Deceased",
        firstAppearance: "Season 1, Episode 1",
        weaponOfChoice: "Shotgun",
        role: "Former Deputy"
    }
];

var main = document.querySelector('#main')

var allActors = ''

characters.forEach(function (elem, idx) {
    allActors += `<div class="character-card">
        <div class="img-cntnr">
          <img
            src="${elem.image}"
            alt=""
          />
        </div>
        <div class="about">
          <h3>Character Name: ${elem.characterName}</h3>
          <h3>Actor: ${elem.actor}</h3>
          <h3>Kills: ${elem.totalKills}</h3>
          <h3>Residence: ${elem.affiliation}</h3>
          <h3>Status: ${elem.status}</h3>
          <h3>First Appearence: ${elem.firstAppearance}</h3>
          <h3>Weapon: ${elem.weaponOfChoice}</h3>
          <h3>Role: ${elem.role}</h3>
        </div>
      </div>`
})

main.innerHTML = allActors
console.log(allActors);