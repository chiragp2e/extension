import '../../frontend/kalp-gateway/main.wasm';

// Define a JavaScript function to call a Go function
export function callMyGoFunction() {
  // Replace 'myGoFunction' with the actual name of your Go function
  return window.myGoFunction();
}
