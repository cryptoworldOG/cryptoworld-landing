import React, { useState } from "react";
import { ethers } from "ethers";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { motion } from "framer-motion";

export default function CryptoWorldLanding() {
  const [walletAddress, setWalletAddress] = useState("");
  const [success, setSuccess] = useState(false);

  const handleStripeClick = () => {
    window.location.href = "https://buy.stripe.com/test_payment_link_here";
  };

  const handleMetaMaskPayment = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask to use this feature.");
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      setWalletAddress(address);

      const tx = await signer.sendTransaction({
        to: "0x9AbcD02DCAF5271ACa4b85645aDFE45a32FFc6db",
        value: ethers.parseEther("0.03")
      });
      await tx.wait();
      setSuccess(true);
    } catch (err) {
      console.error(err);
      alert("Transaction failed.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold"
        >
          CryptoWorld
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl md:text-2xl text-gray-300"
        >
          Own the Meme. Flip the World.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-lg text-gray-400"
        >
          The first meme-powered digital city where every plot, casino, wall, and billboard is for sale.
          Stake into the world’s first crowdfunded crypto casino, flip NFT land, and earn from viral hype.
          Built for flippers, creators, and degens who missed Bitcoin and want the next big thing.
        </motion.p>

        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-green-600 text-white p-4 rounded-xl text-lg shadow-lg"
          >
            ✅ Success! Your OG Plot has been claimed. Check your wallet & Discord for next steps.
          </motion.div>
        )}

        <div className="flex flex-col gap-4 items-center py-6">
          <Button
            onClick={handleStripeClick}
            className="bg-purple-600 text-white text-lg px-6 py-3 rounded-2xl shadow-xl"
          >
            🔗 Claim with Credit Card (Stripe)
          </Button>
          <Button
            onClick={handleMetaMaskPayment}
            className="bg-yellow-500 text-black text-lg px-6 py-3 rounded-2xl shadow-xl"
          >
            🦊 Claim with MetaMask (Base Chain)
          </Button>
        </div>
        <p className="text-sm text-gray-500 pt-2">
          ETH / Crypto / Credit Card accepted • First 1,000 members receive mystery airdrop loot
        </p>
      </div>
    </div>
  );
}