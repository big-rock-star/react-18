
import React from './react';
import {ReactDOM} from './react-dom';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(<div>Hello React</div>);

// ReactDOM.render(React.createElement('div', null, 'Hello React'), document.getElementById('root'));
ReactDOM.render(<div style={{color: 'red'}}>Hello React</div>, document.getElementById('root'));
// console.log(<div className='test'>Hello React<div>123<div>456</div></div></div>)

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
