import { render, screen } from "@testing-library/react";
import App from "../src/App";
import { watchMovie } from "../src/App";
import type { Movie } from "../src/interfaces/movie";

describe("App Component", () => {
    test("renders the course name somewhere", () => {
        render(<App />);
        const linkElement = screen.getByText(/Movie Records/i);
        expect(linkElement).toBeInTheDocument();
    });
});
// test("watchMovie function updates the movie's watched status", () => {
//     const testMovie: Movie = {
//         id: "test-1",
//         title: "Test Movie",
//         released: 2020,
//         description: "A test movie",
//         rating: 8,
//         soundtrack: [],
//         watched: { seen: false, liked: false, when: null },
//     };

//     const updatedMovie = watchMovie(testMovie, true, true);

//     // Verify the watched status was updated
//     expect(updatedMovie.watched.seen).toBe(true);
//     expect(updatedMovie.watched.liked).toBe(true);
//     expect(updatedMovie.watched.when).not.toBeNull();

//     // Verify original movie was not mutated
//     expect(testMovie.watched.seen).toBe(false);
//     expect(testMovie.watched.liked).toBe(false);
// });
