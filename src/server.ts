import { fooServerFn } from "@/serverFn";
import handler from "@tanstack/react-start/server-entry";

export default {
  async fetch(request: Request) {
    console.log("Handling request in server.ts");
    const result = await fooServerFn();

    console.log(result);
    return handler.fetch(request);
  },
};
