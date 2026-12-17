
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Coffre {

    mapping(address => uint256) public soldes;

    function deposer() public payable {
        soldes[msg.sender] += msg.value;
    }

    function retirer() public {
        uint256 montant = soldes[msg.sender];

        require(montant > 0, "Solde insuffisant");

        soldes[msg.sender] = 0;

        payable(msg.sender).transfer(montant);
    }
}
