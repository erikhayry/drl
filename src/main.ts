import { BrowserHost } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import { StartPage } from "./StartPage.ts"

const Main = BrowserHost.mount(StartPage, {}, document.getElementById("app")!)

Layer.launch(Main).pipe(Effect.runFork)
