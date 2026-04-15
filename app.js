const element=React.createElement("h1",{id:"first",className:"Piyush",style:{backgroundColor:"aqua"}},"Hello World");
const element2=React.createElement("h2",{id:"second",className:"Piyush",style:{backgroundColor:"blue"}},"Hello coder army");

// ReactDOM.render(element,document.getElementById('root'));
const div=React.createElement("div",{},[element,element2]);
const root=ReactDOM.createRoot(document.getElementById('root'));

// root.render(element);
// root.render(element2);

root.render(div)