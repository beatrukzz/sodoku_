const SUDOKU_API =
   'https://sudoku-api.vercel.app/api/dosuku?query={newboard(limit:1){grids{value,solution}}}';

export const fetchPuzzle = async ({
    setStatus,
    setPuzzle,
    setSolution,
    setSelected,
    setBoard,
    setError
}) => {
    setStatus('');
    setError('');

    try {
      const res = await fetch(SUDOKU_API);
      const data = await res.json();

      const grid = data.newboard.grids[0];
      const puzzle = grid.value.map((row) =>
        row.map((cell) => (cell === 0 ? null : cell))
    );
      const solution = grid.solution;

      setPuzzle(puzzle);
      setSolution(solution);
      setBoard(puzzle.map((row) => [...row]));
      setSelected(null);
    } catch (e) {
        setError('Failed to fetch puzzle.');
    }
};