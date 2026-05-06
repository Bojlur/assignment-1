How do Pick and Omit utility types prevent code duplication while creating specialized "slices" of a master interface? Discuss how this keeps your code DRY (Don't Repeat Yourself).

Pick<T, K>
A TypeScript utility type that constructs a new type by selecting (picking) a set of properties K from an existing type T.

type UserName = Pick<User, "name" | "email">;

Omit<T, K>
A TypeScript utility type that constructs a new type by removing (omitting) a set of properties K from an existing type T.

type PublicUser = Omit<User, "password">;

Short Description (DRY Concept):

Pick and Omit help you create specialized “slices” of a master interface without rewriting the same fields again and again.

1. They reuse existing types instead of duplicating them
2. Keep everything tied to a single source of truth
3. Automatically reflect changes if the main interface updates