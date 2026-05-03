// JSX: javascript XML : look like HTML
// JSX-> react.createElement                                                                                                                         
//const element = React.createElement('h1', {id:'title'}, "hello Coder Army");
// const element1 = React.createElement('div',null,React.createElement('h1', null,"hello"),
// React.createElement('h2',null,"hi"));
// const root = ReactDOM.createRoot(document.getElementById('root'));
// const element = <h1 id="title">Hello coder Army</h1>;
// root.render(element);
const element = <h1>Hello coder Army</h1>
ReactDOM.createRoot(document.getElementById('root')).render(element);
