import { REACT_ELEMENT } from "./utils";

const React = {
  createElement(type, properties, ...children) {
    properties = properties || {};
    let ref = properties.ref;
    let key = properties.key;
    ["key", "ref", "_self", "_source"].forEach((prop) => {
      delete properties[prop];
    });
    let props = { ...properties };
    if (arguments.length > 3) {
      props.children = Array.prototype.slice.call(arguments, 2);
    } else {
      props.children = children;
    }
    return {
      $$typeof: REACT_ELEMENT, // 用于标识这是一个react元素
      ref,
      key,
      type,
      props,
      children,
    };
  },
};

export default React;
