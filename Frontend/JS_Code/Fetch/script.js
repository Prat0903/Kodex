let data = fetch('https://jsonplaceholder.typicode.com/users')
data.then((res) => {
    console.log(res);
    return res.json()
})
    .then((val) => {
        console.log(val);
        console.log('Total number of users returned ->', val.length);
    }).catch((err) => console.log(err))
