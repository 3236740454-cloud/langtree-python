"""确认：只有在临界区内释放 GIL，读改写才会真的丢更新。"""
import threading
import time

WORKERS = 4
COUNT = 0


def bump_bare(rounds: int) -> None:
    global COUNT
    for _ in range(rounds):
        COUNT += 1


def bump_yield(rounds: int) -> None:
    """读与写之间调用 sleep(0)，主动放出 GIL。"""
    global COUNT
    for _ in range(rounds):
        current = COUNT
        time.sleep(0)
        COUNT = current + 1


def trial(worker, rounds: int, trials: int = 5):
    global COUNT
    results = []
    for _ in range(trials):
        COUNT = 0
        threads = [threading.Thread(target=worker, args=(rounds,)) for _ in range(WORKERS)]
        for thread in threads:
            thread.start()
        for thread in threads:
            thread.join()
        results.append(rounds * WORKERS - COUNT)
    return results


def main() -> None:
    for rounds in (300, 1000):
        print(f'sleep(0) rounds={rounds} losses={trial(bump_yield, rounds)}')
    print(f'bare     rounds=200000 losses={trial(bump_bare, 200_000)}')


if __name__ == '__main__':
    main()
