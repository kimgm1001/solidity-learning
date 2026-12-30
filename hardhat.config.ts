import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@nomiclabs/hardhat-vyper";

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  vyper: {
    version: "0.3.8",
  },
  networks: {
    kairos: {
      url: "https://public-en-kairos.node.kaia.io",
      // accounts: ["개인키 자리"] // 배포할 때만 로컬에서 입력하고 커밋하지 않기
    },
  },
  etherscan: {
    apiKey: {
      kairos: "unnecessary",
    },
    customChains: [
      {
        network: "kairos",
        chainId: 1001,
        urls: {
          apiURL: "https://compiler-api-v2.kaiascan.io/kairos/hardhat-verify",
          browserURL: "https://kairos.kaiascan.io",
        }
      },
    ]
  }
};

export default config;

