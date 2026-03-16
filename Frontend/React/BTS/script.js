// console.log(React);

let ui = React.createElement('div', {}, [
    React.createElement('h1', {}, "hey"),
    React.createElement('h1', {}, "bye"),
])

ReactDOM.createRoot(document.getElementById('root')).render(ui)