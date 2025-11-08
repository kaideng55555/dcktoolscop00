import React, { useState } from "react";

export type NetworkType = "mainnet" | "devnet" | "testnet";

export interface DangerZoneProps {
  title?: string;
  description?: string;
  network?: NetworkType;
  defaultNetwork?: NetworkType;
  requireConfirmation?: boolean;
  confirmText?: string;
  children?: React.ReactNode;
  onNetworkChange?: (network: NetworkType) => void;
}

export default function DangerZone({
  title = "Danger Zone",
  description = "Actions in this section can result in on-chain transactions.",
  defaultNetwork = "devnet",
  requireConfirmation = true,
  confirmText = "I understand this will execute on-chain.",
  onNetworkChange,
  children,
}: DangerZoneProps) {
  const [isUnlocked, setUnlocked] = useState(false);
  const [network, setNetwork] = useState<NetworkType>(defaultNetwork);
  const [confirmChecked, setConfirmChecked] = useState(false);

  const handleNetworkChange = (newNetwork: NetworkType) => {
    setNetwork(newNetwork);
    onNetworkChange?.(newNetwork);
  };

  const handleUnlock = () => {
    if (requireConfirmation && !confirmChecked) return;
    setUnlocked(true);
  };

  function requireDevnet(): boolean {
    if (network !== "devnet") {
      alert("⚠️ Danger Zone actions are only allowed on devnet.");
      return false;
    }
    return true;
  }

  return (
    <div style={{ padding: "20px", border: "1px solid red", borderRadius: "8px" }}>
      <h2>{title}</h2>
      <p>{description}</p>

      <div style={{ marginBottom: "10px" }}>
        <label>Network: </label>
        <select
          value={network}
          onChange={(e) => handleNetworkChange(e.target.value as NetworkType)}
        >
          <option value="devnet">Devnet</option>
          <option value="testnet">Testnet</option>
          <option value="mainnet">Mainnet</option>
        </select>
      </div>

      {requireConfirmation && (
        <label>
          <input
            type="checkbox"
            checked={confirmChecked}
            onChange={(e) => setConfirmChecked(e.target.checked)}
          />{" "}
          {confirmText}
        </label>
      )}

      <button
        onClick={handleUnlock}
        disabled={!requireDevnet() || (requireConfirmation && !confirmChecked)}
        style={{ marginTop: "10px" }}
      >
        Unlock Actions
      </button>

      {isUnlocked && <div style={{ marginTop: "15px" }}>{children}</div>}
    </div>
  );
}
