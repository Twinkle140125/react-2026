# Read Props()

- In react `props` means properties.
- They are used to pass data from parent components to child component.

## Charecterstics 

- It read only
- From parent to child
- Uni-directional
- Props can pass anythings(numbers, strings, array, object....)

## Props drilling

- Props driling happens when props are passed through many intermidiate components just to reach a deeply needed child.

```js

    App
     |
    Parent
     |
    Child

```