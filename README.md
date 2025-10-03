#  AsyncLocalStorage issue

## Steps to reproduce

1. Install the modules
2. Run the project using `dev` script
3. Upon the compilation, check the console for the error.

```sh
Error: No Start context found in AsyncLocalStorage. Make sure you are using the function within the server runtime.
```

## Hints

It happens when a server function is called within a `server.ts` file.
