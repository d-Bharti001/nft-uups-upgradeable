const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("My NFT", function () {

    let acc1, acc2;
    let NFTContractFactory;
    let ProxyFactory;

    before(async function () {
        [acc1, acc2] = await ethers.getSigners();
        NFTContractFactory = await ethers.getContractFactory("MyNFT");
        ProxyFactory = await ethers.getContractFactory("ERC1967Proxy");
    });

    it("Should be deployable and mintable", async function () {
        const implementation = await NFTContractFactory.deploy();
        await implementation.waitForDeployment();
        const initData = NFTContractFactory.interface.encodeFunctionData("initialize");
        const proxy = await ProxyFactory.deploy(
            implementation.target,
            initData,
        );
        await proxy.waitForDeployment();

        const myNft = NFTContractFactory.attach(proxy);

        expect(await myNft.owner()).to.equal(acc1);
        await expect(myNft.connect(acc2).mint(1)).to.eventually.be.fulfilled;
        expect(await myNft.ownerOf(1)).to.equal(acc2);
    });

    it("Should be upgradeable", async function () {
        const impl1 = await NFTContractFactory.deploy();
        await impl1.waitForDeployment();
        const initData = NFTContractFactory.interface.encodeFunctionData("initialize");
        const proxy = await ProxyFactory.deploy(
            impl1.target,
            initData,
        );
        await proxy.waitForDeployment();

        const myNft = NFTContractFactory.attach(proxy);

        expect(await myNft.owner()).to.equal(acc1);
        await expect(myNft.connect(acc2).mint(1)).to.eventually.be.fulfilled;
        expect(await myNft.ownerOf(1)).to.equal(acc2);

        // Deploy new implementation
        const impl2 = await NFTContractFactory.deploy();
        await impl2.waitForDeployment();
        // Upgrade with no data
        await expect(myNft.upgradeTo(impl2.target)).to.eventually.be.fulfilled;

        expect(await myNft.owner()).to.equal(acc1); 
        expect(await myNft.ownerOf(1)).to.equal(acc2);
    });
});
