export default {
  async fetch(request) {
    const url = new URL(request.url);

    url.hostname = "moonlit-alfajores-ece98d.netlify.app";

    return fetch(new Request(url, request));
  },
};