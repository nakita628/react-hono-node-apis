import "@typespec/http";
import "@typespec/openapi";

using Http;
using OpenAPI;

@service(#{ title: "react-hono-node-apis hono1 API" })
@info(#{ version: "1.0.0" })
namespace Api;

/** A greeting message. */
@example(#{ message: "Hono1🔥" })
model Message {
  /** The message text */
  message: string;
}

// The path differs per API (/hono1, /hono2) so that the generated hooks and their query keys
// do not collide in the React app, which uses both APIs with one QueryClient.
@route("/hono1")
@tag("hono1")
namespace Hono1 {
  /** Returns a greeting message. */
  @get
  @operationId("readHono1")
  op read(): Message;
}
