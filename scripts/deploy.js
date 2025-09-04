const { ethers } = require("hardhat");

async function main() {
    const NFTContractFactory = await ethers.getContractFactory("MyNFT");
    const ProxyFactory = await ethers.getContractFactory("ERC1967Proxy");

    const nft = await NFTContractFactory.deploy();
    await nft.waitForDeployment();

    console.log("NFT implementation contract deployed:", await nft.getAddress());

    const initData = NFTContractFactory.interface.encodeFunctionData("initialize");
    const proxy = await ProxyFactory.deploy(
        nft.target,
        initData,
    );
    await proxy.waitForDeployment();

    console.log("Proxy contract deployed:", await proxy.getAddress());

    const myNftContract = nft.attach(proxy);

    console.log("Owner:", await myNftContract.owner());
}

main();
