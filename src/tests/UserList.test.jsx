import { render, screen, waitFor } from "@testing-library/react";
import UserList from "../components/UserList";
import axios from "axios";

jest.mock("axios");

test("shows loading initially", () => {
  axios.get.mockResolvedValueOnce({ data: [] });
  render(<UserList />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});

test("renders user names after API resolves", async () => {
  const mockUsers = [{ name: "Alice" }, { name: "Bob" }];
  axios.get.mockResolvedValueOnce({ data: mockUsers });

  render(<UserList />);

  for (const user of mockUsers) {
    expect(await screen.findByText(user.name)).toBeInTheDocument();
  }
});

test('shows "No users found" when API returns empty list', async () => {
  axios.get.mockResolvedValueOnce({ data: [] });

  render(<UserList />);

  expect(await screen.findByText(/no users found/i)).toBeInTheDocument();
});
