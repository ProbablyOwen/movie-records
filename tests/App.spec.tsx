import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";

describe("App Component", () => {
    test("renders the course name somewhere", () => {
        render(<App />);
        const linkElement = screen.getByText(/Movie Records/i);
        expect(linkElement).toBeInTheDocument();
    });

    test("Mark as unwatched button toggles movie watched status", () => {
        render(<App />);

        // Initially, there should be "Mark as watched" buttons
        const watchButtons = screen.getAllByRole("button", {
            name: /Mark as watched/i,
        });
        expect(watchButtons.length).toBeGreaterThan(0);

        // Click the first "Mark as watched" button
        userEvent.click(watchButtons[0]);

        // Now, there should be "Mark as unwatched" buttons
        const unwatchButtons = screen.getAllByRole("button", {
            name: /Mark as unwatched/i,
        });
        expect(unwatchButtons.length).toBeGreaterThan(0);

        // Click the first "Mark as unwatched" button
        userEvent.click(unwatchButtons[0]);

        // Should go back to having "Mark as watched" buttons
        const watchButtonsAgain = screen.getAllByRole("button", {
            name: /Mark as watched/i,
        });
        expect(watchButtonsAgain.length).toBeGreaterThan(0);
    });
});
describe("Does the liked/not liked button toggle correctly?", () => {
    test("Not liked button toggles to Liked and back", () => {
        render(<App />);

        const watchButtons = screen.getAllByRole("button", {
            name: /Mark as watched/i,
        });
        userEvent.click(watchButtons[0]);

        // Initially, "Not liked" appears (liked: false)
        const notLikedButtons = screen.getAllByRole("button", {
            name: /Not liked/i,
        });
        expect(notLikedButtons.length).toBeGreaterThan(0);
        userEvent.click(notLikedButtons[0]);

        // Now, "Liked" should appear
        const likedButtons = screen.getAllByRole("button", {
            name: /Liked/i,
        });
        expect(likedButtons.length).toBeGreaterThan(0);
        userEvent.click(likedButtons[0]);

        // Back to "Not liked"
        const notLikedButtonsAgain = screen.getAllByRole("button", {
            name: /Not liked/i,
        });
        expect(notLikedButtonsAgain.length).toBeGreaterThan(0);
    });
});
