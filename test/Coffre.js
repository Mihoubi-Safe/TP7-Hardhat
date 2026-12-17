
import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("Coffre", function () {

    // TEST 1 : Alice depose et retire ses ETH
    it("rend le dépôt", async function () {

        // 1. PREPARER
        const [alice] = await ethers.getSigners();

        const coffre = await ethers.deployContract("Coffre");
        await coffre.waitForDeployment();

        // 2. AGIR
        await coffre.deposer({
            value: ethers.parseEther("1")
        });

        await coffre.retirer();

        // 3. VERIFIER
        expect(
            await coffre.soldes(alice.address)
        ).to.equal(0n);

    });


    // TEST 2 : Bob ne peut pas retirer les ETH d'Alice
    it("interdit a Bob de retirer le depot de Alice", async function () {

        // 1. PREPARER
        const [alice, bob] = await ethers.getSigners();

        const coffre = await ethers.deployContract("Coffre");
        await coffre.waitForDeployment();

        // 2. AGIR
        // Alice depose 1 ETH
        await coffre.deposer({
            value: ethers.parseEther("1")
        });

        // Bob essaie de retirer
        // 3. VERIFIER
        await expect(
            coffre.connect(bob).retirer()
        ).to.be.revertedWith("Solde insuffisant");

    });

});
