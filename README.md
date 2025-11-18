1. What are some differences between interfaces and types in TypeScript?

Answer:

- Interface declares the shape of an object or class, while type alias can represent any type (object, union, primitive, etc.).
- Interfaces can extend other interfaces using extends type aliases can combine types using intersections.
- Interfaces can be merged (multiple declarations with the same name); type aliases cannot be merged.


2. Explain the difference between any, unknown, and never types in TypeScript.

Answer:

- any: Can be anything. Disables type checking. Example: let x: any = 5; x = "hello"; x.foo(); (unsafe)
- unknown: Can be anything, but you must check its type before using it. Example: let y: unknown = 10; 
- never: Represents values that never occur. Example: function fail(): never { throw new Error("Fail"); } (used for functions that throw or infinite loops)