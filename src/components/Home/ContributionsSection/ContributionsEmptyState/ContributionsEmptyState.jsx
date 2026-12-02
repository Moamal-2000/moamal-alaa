"use client";

import { retryContributions } from "@/app/actions";
import { useTransition } from "react";
import s from "./ContributionsEmptyState.module.scss";

const ContributionsEmptyState = () => {
  const [isPending, startTransition] = useTransition();

  function handleRetry() {
    startTransition(async () => {
      await retryContributions();
    });
  }

  return (
    <div className={s.emptyState} role="alert">
      <p className={s.description}>Something went wrong. Please try again.</p>

      <button
        className={s.retryButton}
        type="button"
        onClick={handleRetry}
        disabled={isPending}
      >
        {isPending ? "Trying again..." : "Try again"}
      </button>
    </div>
  );
};

export default ContributionsEmptyState;
