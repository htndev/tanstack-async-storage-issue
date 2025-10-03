import { createServerFn } from "@tanstack/react-start";

export const fooServerFn = createServerFn().handler(() => {
  console.log("fooServerFn called");
  return { foo: "bar" };
});
