// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract BlockVote {
    uint256 private yesVotes;
    uint256 private noVotes;
    mapping(address => bool) private voted;
    event VoteCast(address indexed voter, bool support);
    function vote(bool support) external {
        require(!voted[msg.sender], "Already voted");
        voted[msg.sender] = true;
        if (support) yesVotes++; else noVotes++;
        emit VoteCast(msg.sender, support);
    }
    function getResults() external view returns (uint256, uint256) {
        return (yesVotes, noVotes);
    }
    function hasVoted(address voter) external view returns (bool) {
        return voted[voter];
    }
}
