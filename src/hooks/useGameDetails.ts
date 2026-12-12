import { useEffect, useReducer } from "react";
import { GameDetailsError, fetchGameDetails, type GameDetails } from "@/services/gameDetails";

type State =
  | { status: "loading" }
  | { status: "success"; details: GameDetails }
  | { status: "error"; message: string };

type Action = { type: "start" } | { type: "success"; details: GameDetails } | { type: "error"; message: string };

const reducer = (_: State, action: Action): State =>
  action.type === "start"
    ? { status: "loading" }
    : action.type === "success"
      ? { status: "success", details: action.details }
      : { status: "error", message: action.message };

/** Loads FreeToGame details for one game, cancelling in-flight requests on unmount or retry. */
export default function useGameDetails(id: number, attempt = 0) {
  const [state, dispatch] = useReducer(reducer, { status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    dispatch({ type: "start" });
    fetchGameDetails(id, controller.signal)
      .then((details) => dispatch({ type: "success", details }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        dispatch({
          type: "error",
          message: error instanceof GameDetailsError ? error.message : "Unable to load game details.",
        });
      });
    return () => controller.abort();
  }, [id, attempt]);

  return state;
}
