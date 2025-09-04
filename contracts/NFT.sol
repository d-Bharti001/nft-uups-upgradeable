// SPDX-License-Identifier: UNLICENSED
pragma solidity 0.8.28;

import {Ownable2StepUpgradeable} from "@openzeppelin/contracts-upgradeable/access/Ownable2StepUpgradeable.sol";
import {ERC721Upgradeable} from "@openzeppelin/contracts-upgradeable/token/ERC721/ERC721Upgradeable.sol";
import {UUPSUpgradeable} from "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";

contract MyNFT is Ownable2StepUpgradeable, ERC721Upgradeable, UUPSUpgradeable {
    constructor() {
        _disableInitializers();
    }

    function initialize() external initializer {
        __Ownable2Step_init();
        __ERC721_init("MyNFT", "MY_NFT");
        __UUPSUpgradeable_init();
    }

    function mint(uint256 tokenId) external {
        _mint(_msgSender(), tokenId);
    }

    function _authorizeUpgrade(address newImplementation) internal override onlyOwner {}
}
