import { REACT_ELEMENT } from "./utils";

function render(element, container) {
    //   将虚拟dom 转化成 真实 dom 节点
    //   将真实 dom 节点挂载到容器中
    mount(element, container);
}

function mount(element, container) {
    let newDom = createDom(element);
    newDom && container.appendChild(newDom);
}

function createDom(VNode) {
    // 根据虚拟dom 创建真实 dom 节点 处理子元素 处理属性
    const { type, props } = VNode;
    debugger
    let dom;
    console.log(VNode.$$typeof, REACT_ELEMENT)
    if(type && VNode.$$typeof === REACT_ELEMENT) {
        dom = document.createElement(type);
    }

    if( props ) {
        if( typeof props.children === 'object' && props.children.type) {
            mount(props.children, dom)
        } else if (Array.isArray(props.children)) {
            mountArray(props.children, dom)
        } else if (typeof props.children === 'string' || typeof props.children === 'number') {
           dom.appendChild(document.createTextNode(props.children))
        }
    }
    setPropsForDOM(dom, props)
    return dom
}

function mountArray(children, dom) {
    if(!Array.isArray(children)) {
        return;
    }
    children.forEach(child => {
        if(typeof child === 'string' || typeof child === 'number') {
            dom.appendChild(document.createTextNode(child))
        } else {
            mount(child, dom)
        }
    })
}

function setPropsForDOM(dom, props) {
    if(!dom || !props) {
        return;
    }
    for(let prop in props) {
        if(prop == 'children') continue;
        if(prop == 'style') {
            Object.keys(props[prop]).forEach(key => {
                dom.style[key] = props[prop][key];
        });
        } else if (prop == 'className') {
            dom.className = props[prop];
        } else if (prop == 'onClick') {
            dom.addEventListener('click', props[prop]);
        } else {
            dom.setAttribute(prop, props[prop]);
        }
    }
}

export const ReactDOM = {
    render,
}