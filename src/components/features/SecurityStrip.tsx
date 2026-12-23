"use client";

import { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { SecureDive } from "@/components/features/detail/SecureDive";
import { SecureSteps } from "@/components/features/detail/SecureSteps";

/** Follows one message from phone to laptop. Reduced motion and browsers without WebGL get the steps under each other. */
export function SecurityStrip() {
  const reduce = !!useReducedMotion();
  const [unsupported, setUnsupported] = useState(false);
  const onUnsupported = useCallback(() => setUnsupported(true), []);
  return reduce || unsupported ? <SecureSteps still={reduce} /> : <SecureDive onUnsupported={onUnsupported} />;
}
