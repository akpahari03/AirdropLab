import React from "react"
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react"
import {WalletAdapterNetwork} from "@solana/wallet-adapter-base"
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui"
import {RequestAirdrop} from "./RequestAirdrop"
import {ShowSolBalance} from "./ShowSolBalance"
import {SendTokens} from "./SendTokens"
import {SignMessage} from "./SignMessage"
// import {clusterApiUrl} from "@solana/web3.js"

import "@solana/wallet-adapter-react-ui/styles.css";

const rpcEndpoint = import.meta.env.VITE_SOLANA_RPC_ENDPOINT;

function App() {
  return (
    <ConnectionProvider endpoint={rpcEndpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div style={{ display: "flex", justifyContent: "space-between" }} >
            <WalletMultiButton/>
            <WalletDisconnectButton/>
            <RequestAirdrop/>
            <ShowSolBalance/>
            <SendTokens/>
            <SignMessage/>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}

export default App;