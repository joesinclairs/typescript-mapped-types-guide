type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

interface User { id: number; name: string; }
type NullableUser = Nullable<User>;
