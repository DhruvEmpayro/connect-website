"use client";

import { useCallback, useState } from "react";
import { SecureDive } from "@/components/features/detail/SecureDive";
import { SecureSteps } from "@/components/features/detail/SecureSteps";
import { useStillLayout } from "@/hooks/useStillLayout";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Follows one message from phone to laptop. Reduced motion and browsers without WebGL get the steps under each other. */
export function SecurityStrip() {
  const reduce = !!useReducedMotion();
  const still = useStillLayout();
  const [unsupported, setUnsupported] = useState(false);
  const onUnsupported = useCallback(() => setUnsupported(true), []);
  return still || unsupported ? <SecureSteps still={reduce} /> : <SecureDive onUnsupported={onUnsupported} />;
}
