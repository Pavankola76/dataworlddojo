export type PythonProblem = {
    id: string;
    title: string;
    company: string;
    difficulty: "Easy" | "Medium" | "Hard";
    topics: string[];
    acceptanceRate: number;
    description: string;
    examples: { input: string; output: string; explanation?: string }[];
    starterCode: string;
    hints: string[];
    solution: {
        code: string;
        explanation: string;
    };
};

export const PYTHON_PROBLEMS: PythonProblem[] = [
    // ===== STRING MANIPULATION =====
    {
        id: "reverse-words-in-string",
        title: "Reverse Words in a String",
        company: "Google",
        difficulty: "Easy",
        topics: ["Strings", "List Operations"],
        acceptanceRate: 88,
        description: "Given a string containing words separated by spaces, reverse the order of the words. Remove any leading/trailing whitespace and reduce multiple spaces to a single space.",
        examples: [
            { input: '"  the sky  is blue  "', output: '"blue is sky the"', explanation: "Reversed word order with cleaned whitespace." },
            { input: '"hello world"', output: '"world hello"' },
        ],
        starterCode: 'def reverse_words(s: str) -> str:\n    """Reverse the order of words in a string."""\n    # Your code here\n    pass',
        hints: ["Use split() without arguments to handle multiple spaces.", "Reverse the list of words with [::-1] or reversed().", "Join back with ' '.join()."],
        solution: {
            code: 'def reverse_words(s: str) -> str:\n    """Reverse the order of words in a string."""\n    words = s.split()\n    return " ".join(words[::-1])',
            explanation: "split() without args splits on any whitespace and removes empty strings. [::-1] reverses the list, then join() rebuilds the string.",
        },
    },
    {
        id: "valid-anagram",
        title: "Check if Two Strings are Anagrams",
        company: "Amazon",
        difficulty: "Easy",
        topics: ["Strings", "Hash Maps"],
        acceptanceRate: 92,
        description: "Given two strings s and t, return True if t is an anagram of s, and False otherwise. An anagram uses the exact same characters with the same frequencies.",
        examples: [
            { input: 's = "anagram", t = "nagaram"', output: "True" },
            { input: 's = "rat", t = "car"', output: "False" },
        ],
        starterCode: 'def is_anagram(s: str, t: str) -> bool:\n    """Check if two strings are anagrams."""\n    # Your code here\n    pass',
        hints: ["You can use collections.Counter for character frequency.", "Or sort both strings and compare.", "Edge case: different lengths means not an anagram."],
        solution: {
            code: 'from collections import Counter\n\ndef is_anagram(s: str, t: str) -> bool:\n    """Check if two strings are anagrams."""\n    return Counter(s) == Counter(t)',
            explanation: "Counter creates a frequency dictionary for each string. Two anagrams will have identical frequency dictionaries.",
        },
    },
    // ===== DATA STRUCTURES =====
    {
        id: "two-sum-dict",
        title: "Two Sum Using Hash Map",
        company: "Meta",
        difficulty: "Easy",
        topics: ["Hash Maps", "Arrays"],
        acceptanceRate: 85,
        description: "Given a list of integers and a target, return the indices of the two numbers that add up to the target. Assume exactly one solution exists.",
        examples: [
            { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
            { input: "nums = [3, 2, 4], target = 6", output: "[1, 2]" },
        ],
        starterCode: 'def two_sum(nums: list[int], target: int) -> list[int]:\n    """Return indices of two numbers that add to target."""\n    # Your code here\n    pass',
        hints: ["Use a dictionary to store {value: index}.", "For each num, check if target - num exists in the dict.", "Single pass: O(n) time, O(n) space."],
        solution: {
            code: 'def two_sum(nums: list[int], target: int) -> list[int]:\n    """Return indices of two numbers that add to target."""\n    seen = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]\n        seen[num] = i\n    return []',
            explanation: "We iterate once, storing each number and its index. For each number, we check if the complement (target - num) was seen before.",
        },
    },
    {
        id: "flatten-nested-list",
        title: "Flatten a Nested List",
        company: "Google",
        difficulty: "Medium",
        topics: ["Recursion", "Data Structures"],
        acceptanceRate: 68,
        description: "Given a nested list of integers (which may contain other lists), flatten it into a single list of integers.",
        examples: [
            { input: "[1, [2, [3, 4], 5], 6]", output: "[1, 2, 3, 4, 5, 6]" },
            { input: "[[1, 2], [3, [4, 5]]]", output: "[1, 2, 3, 4, 5]" },
        ],
        starterCode: 'def flatten(nested: list) -> list[int]:\n    """Flatten a nested list of integers."""\n    # Your code here\n    pass',
        hints: ["Use recursion: if an element is a list, recurse.", "Base case: if the element is an integer, append it.", "You can also use isinstance(item, list) to check."],
        solution: {
            code: 'def flatten(nested: list) -> list[int]:\n    """Flatten a nested list of integers."""\n    result = []\n    for item in nested:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result',
            explanation: "Recursively iterate through each element. If it's a list, recurse and extend the result. Otherwise, append the integer directly.",
        },
    },
    {
        id: "lru-cache-implementation",
        title: "Implement an LRU Cache",
        company: "Amazon",
        difficulty: "Hard",
        topics: ["Data Structures", "OOP"],
        acceptanceRate: 32,
        description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement get(key) and put(key, value) methods. When the cache reaches capacity, evict the least recently used item.",
        examples: [
            { input: 'cache = LRUCache(2)\ncache.put(1, 1)\ncache.put(2, 2)\ncache.get(1)  # returns 1\ncache.put(3, 3)  # evicts key 2\ncache.get(2)  # returns -1', output: "1, -1" },
        ],
        starterCode: 'class LRUCache:\n    def __init__(self, capacity: int):\n        """Initialize LRU cache with given capacity."""\n        # Your code here\n        pass\n\n    def get(self, key: int) -> int:\n        """Return value if key exists, else -1."""\n        # Your code here\n        pass\n\n    def put(self, key: int, value: int) -> None:\n        """Insert or update key-value pair. Evict LRU if at capacity."""\n        # Your code here\n        pass',
        hints: ["Use an OrderedDict from collections.", "On get/put, move the key to the end (most recent).", "On put when at capacity, popitem(last=False) removes the LRU."],
        solution: {
            code: 'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        self.cache = OrderedDict()\n\n    def get(self, key: int) -> int:\n        if key not in self.cache:\n            return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n\n    def put(self, key: int, value: int) -> None:\n        if key in self.cache:\n            self.cache.move_to_end(key)\n        self.cache[key] = value\n        if len(self.cache) > self.capacity:\n            self.cache.popitem(last=False)',
            explanation: "OrderedDict maintains insertion order. move_to_end marks as recently used. popitem(last=False) evicts the oldest (least recently used) entry.",
        },
    },
    // ===== LIST COMPREHENSIONS & FUNCTIONAL =====
    {
        id: "matrix-transpose",
        title: "Transpose a Matrix",
        company: "Microsoft",
        difficulty: "Easy",
        topics: ["List Comprehensions", "Matrix"],
        acceptanceRate: 90,
        description: "Given a 2D matrix represented as a list of lists, return its transpose.",
        examples: [
            { input: "[[1, 2, 3], [4, 5, 6]]", output: "[[1, 4], [2, 5], [3, 6]]" },
        ],
        starterCode: 'def transpose(matrix: list[list[int]]) -> list[list[int]]:\n    """Return the transpose of a matrix."""\n    # Your code here\n    pass',
        hints: ["Use zip(*matrix) to unpack rows into columns.", "Convert each tuple from zip back to a list.", "Or use a nested list comprehension."],
        solution: {
            code: 'def transpose(matrix: list[list[int]]) -> list[list[int]]:\n    """Return the transpose of a matrix."""\n    return [list(row) for row in zip(*matrix)]',
            explanation: "zip(*matrix) unpacks each row as an argument, effectively transposing rows and columns. We convert tuples back to lists.",
        },
    },
    {
        id: "group-by-key",
        title: "Group List of Dicts by Key",
        company: "Stripe",
        difficulty: "Medium",
        topics: ["Dict Operations", "Data Transformation"],
        acceptanceRate: 72,
        description: "Given a list of dictionaries, group them by a specified key. Return a dictionary where each key maps to a list of matching records.",
        examples: [
            { input: 'records = [{"dept": "eng", "name": "Alice"}, {"dept": "eng", "name": "Bob"}, {"dept": "sales", "name": "Charlie"}], key = "dept"', output: '{"eng": [{"dept": "eng", "name": "Alice"}, {"dept": "eng", "name": "Bob"}], "sales": [{"dept": "sales", "name": "Charlie"}]}' },
        ],
        starterCode: 'def group_by(records: list[dict], key: str) -> dict[str, list[dict]]:\n    """Group a list of dicts by a specified key."""\n    # Your code here\n    pass',
        hints: ["Use collections.defaultdict(list).", "Iterate through records, appending each to the correct group.", "The key is record[key]."],
        solution: {
            code: 'from collections import defaultdict\n\ndef group_by(records: list[dict], key: str) -> dict[str, list[dict]]:\n    """Group a list of dicts by a specified key."""\n    groups = defaultdict(list)\n    for record in records:\n        groups[record[key]].append(record)\n    return dict(groups)',
            explanation: "defaultdict(list) auto-creates empty lists for new keys. We iterate through records, grouping each by the specified key value.",
        },
    },
    // ===== FILE I/O & CSV =====
    {
        id: "parse-csv-to-dicts",
        title: "Parse CSV String to List of Dicts",
        company: "Airbnb",
        difficulty: "Easy",
        topics: ["File I/O", "CSV Processing"],
        acceptanceRate: 82,
        description: "Given a CSV string where the first line is the header, parse it into a list of dictionaries. Each dict should use column names as keys.",
        examples: [
            { input: '"name,age,city\\nAlice,30,NYC\\nBob,25,SF"', output: '[{"name": "Alice", "age": "30", "city": "NYC"}, {"name": "Bob", "age": "25", "city": "SF"}]' },
        ],
        starterCode: 'def parse_csv(csv_string: str) -> list[dict]:\n    """Parse a CSV string into a list of dictionaries."""\n    # Your code here\n    pass',
        hints: ["Split by newline to get rows.", "First row is headers, split by comma.", "Zip headers with each data row to create dicts."],
        solution: {
            code: 'def parse_csv(csv_string: str) -> list[dict]:\n    """Parse a CSV string into a list of dictionaries."""\n    lines = csv_string.strip().split("\\n")\n    headers = lines[0].split(",")\n    return [dict(zip(headers, line.split(","))) for line in lines[1:]]',
            explanation: "Split into lines, extract headers from the first line, then zip each subsequent row with headers to create dictionaries.",
        },
    },
    {
        id: "merge-json-files",
        title: "Merge Multiple JSON Records",
        company: "Netflix",
        difficulty: "Medium",
        topics: ["JSON Processing", "Data Transformation"],
        acceptanceRate: 65,
        description: "Given two lists of JSON-like dictionaries sharing a common 'id' field, perform a left join merge. Include all records from the left list, enriching with matching fields from the right list.",
        examples: [
            { input: 'left = [{"id": 1, "name": "Alice"}, {"id": 2, "name": "Bob"}]\nright = [{"id": 1, "score": 95}]', output: '[{"id": 1, "name": "Alice", "score": 95}, {"id": 2, "name": "Bob"}]' },
        ],
        starterCode: 'def merge_records(left: list[dict], right: list[dict], key: str = "id") -> list[dict]:\n    """Left join merge two lists of dicts on a common key."""\n    # Your code here\n    pass',
        hints: ["Build a lookup dict from the right list: {id: record}.", "Iterate through left, merging with right if key matches.", "Use dict unpacking {**left_rec, **right_rec}."],
        solution: {
            code: 'def merge_records(left: list[dict], right: list[dict], key: str = "id") -> list[dict]:\n    """Left join merge two lists of dicts on a common key."""\n    right_lookup = {r[key]: r for r in right}\n    result = []\n    for rec in left:\n        merged = {**rec}\n        if rec[key] in right_lookup:\n            merged.update(right_lookup[rec[key]])\n        result.append(merged)\n    return result',
            explanation: "Build a hash map from the right list for O(1) lookups. Iterate through left, merging matching records using dict unpacking.",
        },
    },
    // ===== ETL & DATA PIPELINES =====
    {
        id: "deduplicate-records",
        title: "Deduplicate Records by Key",
        company: "Uber",
        difficulty: "Easy",
        topics: ["ETL", "Deduplication"],
        acceptanceRate: 85,
        description: "Given a list of records (dicts) that may contain duplicates, deduplicate them based on a specified key, keeping the last occurrence.",
        examples: [
            { input: 'records = [{"id": 1, "v": "a"}, {"id": 2, "v": "b"}, {"id": 1, "v": "c"}], key = "id"', output: '[{"id": 2, "v": "b"}, {"id": 1, "v": "c"}]', explanation: "id=1 appeared twice, keep the last one with v='c'." },
        ],
        starterCode: 'def deduplicate(records: list[dict], key: str) -> list[dict]:\n    """Deduplicate records by key, keeping the last occurrence."""\n    # Your code here\n    pass',
        hints: ["Iterate in reverse to find last occurrences first.", "Or use a dict to overwrite: {record[key]: record}.", "dict.values() preserves insertion order in Python 3.7+."],
        solution: {
            code: 'def deduplicate(records: list[dict], key: str) -> list[dict]:\n    """Deduplicate records by key, keeping the last occurrence."""\n    seen = {}\n    for rec in records:\n        seen[rec[key]] = rec\n    return list(seen.values())',
            explanation: "By iterating forward and overwriting, the last occurrence for each key wins. dict.values() gives us the deduplicated records.",
        },
    },
    {
        id: "batch-processor",
        title: "Process Data in Batches",
        company: "Amazon",
        difficulty: "Medium",
        topics: ["ETL", "Generators"],
        acceptanceRate: 70,
        description: "Write a generator function that yields batches of a specified size from a given iterable. The last batch may be smaller if there aren't enough elements.",
        examples: [
            { input: "items = [1,2,3,4,5,6,7], batch_size = 3", output: "[[1,2,3], [4,5,6], [7]]" },
        ],
        starterCode: 'def batch(iterable, size: int):\n    """Yield successive batches of given size from iterable."""\n    # Your code here\n    pass',
        hints: ["Use range(0, len, size) to generate start indices.", "Slice iterable[i:i+size] for each batch.", "For true generator behavior, use itertools.islice."],
        solution: {
            code: 'def batch(iterable, size: int):\n    """Yield successive batches of given size from iterable."""\n    items = list(iterable)\n    for i in range(0, len(items), size):\n        yield items[i:i + size]',
            explanation: "We convert to a list first, then use range with step=size to slice the list into chunks. yield makes this a generator.",
        },
    },
    {
        id: "schema-validator",
        title: "Validate Data Against Schema",
        company: "Stripe",
        difficulty: "Medium",
        topics: ["ETL", "Validation"],
        acceptanceRate: 58,
        description: "Given a list of records and a schema (dict mapping column names to expected types like 'str', 'int', 'float'), validate each record. Return a list of (index, errors) tuples for records that fail validation.",
        examples: [
            { input: 'records = [{"name": "Alice", "age": 30}, {"name": "Bob", "age": "old"}]\nschema = {"name": str, "age": int}', output: '[(1, {"age": "expected int, got str"})]' },
        ],
        starterCode: 'def validate(records: list[dict], schema: dict) -> list[tuple]:\n    """Validate records against a schema. Return (index, errors) for failures."""\n    # Your code here\n    pass',
        hints: ["Iterate with enumerate for the index.", "For each record, check isinstance(value, expected_type).", "Also check for missing keys."],
        solution: {
            code: 'def validate(records: list[dict], schema: dict) -> list[tuple]:\n    """Validate records against a schema. Return (index, errors) for failures."""\n    errors_list = []\n    for i, record in enumerate(records):\n        errors = {}\n        for col, expected_type in schema.items():\n            if col not in record:\n                errors[col] = "missing field"\n            elif not isinstance(record[col], expected_type):\n                actual = type(record[col]).__name__\n                errors[col] = f"expected {expected_type.__name__}, got {actual}"\n        if errors:\n            errors_list.append((i, errors))\n    return errors_list',
            explanation: "Iterate through each record, checking every schema column for presence and type correctness. Collect all errors per record.",
        },
    },
    // ===== DECORATORS & FUNCTIONAL =====
    {
        id: "retry-decorator",
        title: "Implement a Retry Decorator",
        company: "Netflix",
        difficulty: "Medium",
        topics: ["Decorators", "Error Handling"],
        acceptanceRate: 55,
        description: "Write a decorator that retries a function up to max_retries times if it raises an exception. If all retries fail, raise the last exception.",
        examples: [
            { input: '@retry(max_retries=3)\ndef unstable_api(): ...\n# Retries up to 3 times on failure', output: "Function executes successfully or raises after 3 attempts." },
        ],
        starterCode: 'def retry(max_retries: int = 3):\n    """Decorator that retries a function on failure."""\n    # Your code here\n    pass',
        hints: ["This is a decorator factory — it returns a decorator.", "Use functools.wraps to preserve the original function metadata.", "Catch exceptions in a loop, re-raise on final attempt."],
        solution: {
            code: 'import functools\nimport time\n\ndef retry(max_retries: int = 3):\n    """Decorator that retries a function on failure."""\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            last_exception = None\n            for attempt in range(max_retries):\n                try:\n                    return func(*args, **kwargs)\n                except Exception as e:\n                    last_exception = e\n                    time.sleep(0.1 * (attempt + 1))\n            raise last_exception\n        return wrapper\n    return decorator',
            explanation: "Three layers: factory(max_retries) → decorator(func) → wrapper(*args). The wrapper loops retries, catching exceptions and sleeping with backoff.",
        },
    },
    {
        id: "memoize-decorator",
        title: "Implement a Memoization Decorator",
        company: "Google",
        difficulty: "Medium",
        topics: ["Decorators", "Caching"],
        acceptanceRate: 62,
        description: "Write a decorator that caches the results of a function based on its arguments. Subsequent calls with the same args should return the cached result.",
        examples: [
            { input: '@memoize\ndef fib(n): ...\nfib(10)  # computed\nfib(10)  # cached', output: "Second call returns instantly from cache." },
        ],
        starterCode: 'def memoize(func):\n    """Decorator that caches function results."""\n    # Your code here\n    pass',
        hints: ["Use a dictionary to store results.", "The key should be the function arguments.", "Use functools.wraps to preserve metadata."],
        solution: {
            code: 'import functools\n\ndef memoize(func):\n    """Decorator that caches function results."""\n    cache = {}\n    @functools.wraps(func)\n    def wrapper(*args):\n        if args not in cache:\n            cache[args] = func(*args)\n        return cache[args]\n    return wrapper',
            explanation: "A closure over a cache dict. Args tuple is used as the key. If not cached, compute and store. Otherwise return cached value.",
        },
    },
    // ===== OOP =====
    {
        id: "stack-with-min",
        title: "Stack with O(1) Min Operation",
        company: "Uber",
        difficulty: "Medium",
        topics: ["OOP", "Data Structures"],
        acceptanceRate: 60,
        description: "Design a stack that supports push, pop, top, and retrieving the minimum element in O(1) time.",
        examples: [
            { input: 'stack = MinStack()\nstack.push(3)\nstack.push(1)\nstack.push(2)\nstack.get_min()  # returns 1\nstack.pop()\nstack.get_min()  # still 1', output: "1, 1" },
        ],
        starterCode: 'class MinStack:\n    def __init__(self):\n        # Your code here\n        pass\n\n    def push(self, val: int) -> None:\n        pass\n\n    def pop(self) -> None:\n        pass\n\n    def top(self) -> int:\n        pass\n\n    def get_min(self) -> int:\n        pass',
        hints: ["Use two stacks: one for values, one for minimums.", "When pushing, also push to min_stack if val <= current min.", "When popping, pop from min_stack if it matches."],
        solution: {
            code: 'class MinStack:\n    def __init__(self):\n        self.stack = []\n        self.min_stack = []\n\n    def push(self, val: int) -> None:\n        self.stack.append(val)\n        if not self.min_stack or val <= self.min_stack[-1]:\n            self.min_stack.append(val)\n\n    def pop(self) -> None:\n        val = self.stack.pop()\n        if val == self.min_stack[-1]:\n            self.min_stack.pop()\n\n    def top(self) -> int:\n        return self.stack[-1]\n\n    def get_min(self) -> int:\n        return self.min_stack[-1]',
            explanation: "The min_stack tracks the running minimum. When we pop the current min, the previous min is revealed underneath.",
        },
    },
    // ===== REGEX & TEXT PROCESSING =====
    {
        id: "extract-emails",
        title: "Extract Email Addresses from Text",
        company: "LinkedIn",
        difficulty: "Easy",
        topics: ["Regex", "Text Processing"],
        acceptanceRate: 80,
        description: "Given a block of text, extract all valid email addresses and return them as a sorted list of unique emails.",
        examples: [
            { input: '"Contact alice@gmail.com or bob@yahoo.com. Also reach alice@gmail.com"', output: '["alice@gmail.com", "bob@yahoo.com"]' },
        ],
        starterCode: 'def extract_emails(text: str) -> list[str]:\n    """Extract unique email addresses from text, sorted."""\n    # Your code here\n    pass',
        hints: ["Use re.findall with an email pattern.", "Pattern: r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}'", "Use set() for uniqueness, then sort."],
        solution: {
            code: 'import re\n\ndef extract_emails(text: str) -> list[str]:\n    """Extract unique email addresses from text, sorted."""\n    pattern = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}"\n    emails = re.findall(pattern, text)\n    return sorted(set(emails))',
            explanation: "The regex pattern matches standard email formats. findall extracts all matches, set() removes duplicates, and sorted() orders them.",
        },
    },
    {
        id: "log-parser",
        title: "Parse Application Log Lines",
        company: "Datadog",
        difficulty: "Medium",
        topics: ["Regex", "Log Processing"],
        acceptanceRate: 55,
        description: "Parse log lines in the format '[TIMESTAMP] LEVEL: message' into structured dicts. Extract timestamp, level, and message. Return only lines with level ERROR or WARN.",
        examples: [
            { input: '"[2024-01-15 10:30:00] ERROR: Connection timeout\\n[2024-01-15 10:30:01] INFO: Retry successful\\n[2024-01-15 10:30:02] WARN: High latency"', output: '[{"timestamp": "2024-01-15 10:30:00", "level": "ERROR", "message": "Connection timeout"}, {"timestamp": "2024-01-15 10:30:02", "level": "WARN", "message": "High latency"}]' },
        ],
        starterCode: 'def parse_logs(log_text: str) -> list[dict]:\n    """Parse log lines, returning only ERROR and WARN entries."""\n    # Your code here\n    pass',
        hints: ["Use regex with named groups: (?P<timestamp>...) etc.", "Pattern: r'\\[(?P<timestamp>.+?)\\] (?P<level>\\w+): (?P<message>.+)'", "Filter for level in ('ERROR', 'WARN')."],
        solution: {
            code: 'import re\n\ndef parse_logs(log_text: str) -> list[dict]:\n    """Parse log lines, returning only ERROR and WARN entries."""\n    pattern = r"\\[(?P<timestamp>.+?)\\] (?P<level>\\w+): (?P<message>.+)"\n    results = []\n    for line in log_text.strip().split("\\n"):\n        match = re.match(pattern, line)\n        if match and match.group("level") in ("ERROR", "WARN"):\n            results.append(match.groupdict())\n    return results',
            explanation: "Named groups in the regex extract each field. We filter for ERROR/WARN levels and return the structured data as dicts.",
        },
    },
    // ===== ERROR HANDLING =====
    {
        id: "safe-json-parse",
        title: "Safe JSON Parser with Defaults",
        company: "Stripe",
        difficulty: "Easy",
        topics: ["Error Handling", "JSON"],
        acceptanceRate: 88,
        description: "Write a function that safely parses a JSON string. If parsing fails, return a default value. If a list of required keys is provided, validate they exist in the parsed result.",
        examples: [
            { input: 'safe_parse(\'{"a": 1}\', required_keys=["a"])', output: '{"a": 1}' },
            { input: 'safe_parse("invalid json", default={})', output: "{}" },
        ],
        starterCode: 'def safe_parse(json_str: str, default=None, required_keys: list = None):\n    """Safely parse JSON with validation."""\n    # Your code here\n    pass',
        hints: ["Wrap json.loads in a try/except.", "Check for required keys after parsing.", "Return the default on any failure."],
        solution: {
            code: 'import json\n\ndef safe_parse(json_str: str, default=None, required_keys: list = None):\n    """Safely parse JSON with validation."""\n    try:\n        result = json.loads(json_str)\n        if required_keys:\n            for key in required_keys:\n                if key not in result:\n                    return default\n        return result\n    except (json.JSONDecodeError, TypeError):\n        return default',
            explanation: "try/except catches invalid JSON. After successful parsing, we validate required keys exist. Any failure returns the default value.",
        },
    },
    // ===== API & ASYNC =====
    {
        id: "rate-limiter",
        title: "Implement a Rate Limiter",
        company: "Uber",
        difficulty: "Hard",
        topics: ["OOP", "System Design"],
        acceptanceRate: 35,
        description: "Implement a token bucket rate limiter. It should allow max_requests requests per window_seconds. The allow_request() method returns True if the request is allowed, False otherwise.",
        examples: [
            { input: 'limiter = RateLimiter(max_requests=3, window_seconds=60)\nlimiter.allow_request()  # True\nlimiter.allow_request()  # True\nlimiter.allow_request()  # True\nlimiter.allow_request()  # False (limit reached)', output: "True, True, True, False" },
        ],
        starterCode: 'class RateLimiter:\n    def __init__(self, max_requests: int, window_seconds: int):\n        # Your code here\n        pass\n\n    def allow_request(self) -> bool:\n        # Your code here\n        pass',
        hints: ["Track timestamps of recent requests.", "Remove expired timestamps (older than window).", "Allow if count < max_requests."],
        solution: {
            code: 'import time\nfrom collections import deque\n\nclass RateLimiter:\n    def __init__(self, max_requests: int, window_seconds: int):\n        self.max_requests = max_requests\n        self.window = window_seconds\n        self.timestamps = deque()\n\n    def allow_request(self) -> bool:\n        now = time.time()\n        # Remove expired timestamps\n        while self.timestamps and self.timestamps[0] <= now - self.window:\n            self.timestamps.popleft()\n        if len(self.timestamps) < self.max_requests:\n            self.timestamps.append(now)\n            return True\n        return False',
            explanation: "Sliding window approach: deque stores request timestamps. We purge expired ones, then check if we're under the limit. O(1) amortized.",
        },
    },
    {
        id: "api-paginator",
        title: "Generic API Paginator",
        company: "Airbnb",
        difficulty: "Medium",
        topics: ["Generators", "API Integration"],
        acceptanceRate: 60,
        description: "Write a generator that paginates through an API response. Given a function that accepts a page number and returns (items, has_more), yield all items across all pages.",
        examples: [
            { input: 'def mock_api(page): return ([page*10+i for i in range(3)], page < 2)\nlist(paginate(mock_api))', output: "[0, 1, 2, 10, 11, 12, 20, 21, 22]" },
        ],
        starterCode: 'def paginate(fetch_page):\n    """Generator that yields all items across paginated API pages."""\n    # Your code here\n    pass',
        hints: ["Start at page 0 or 1.", "Call fetch_page(page) to get (items, has_more).", "Yield from items, increment page until not has_more."],
        solution: {
            code: 'def paginate(fetch_page):\n    """Generator that yields all items across paginated API pages."""\n    page = 0\n    while True:\n        items, has_more = fetch_page(page)\n        yield from items\n        if not has_more:\n            break\n        page += 1',
            explanation: "A while loop fetches each page, yielding all items with 'yield from'. We break when has_more is False, cleanly handling pagination.",
        },
    },
    // ===== ALGORITHMS =====
    {
        id: "binary-search",
        title: "Binary Search Implementation",
        company: "Google",
        difficulty: "Easy",
        topics: ["Algorithms", "Searching"],
        acceptanceRate: 82,
        description: "Implement binary search on a sorted list. Return the index of the target element, or -1 if not found.",
        examples: [
            { input: "nums = [1, 3, 5, 7, 9, 11], target = 7", output: "3" },
            { input: "nums = [1, 3, 5, 7, 9, 11], target = 4", output: "-1" },
        ],
        starterCode: 'def binary_search(nums: list[int], target: int) -> int:\n    """Return index of target, or -1 if not found."""\n    # Your code here\n    pass',
        hints: ["Use two pointers: left and right.", "Calculate mid = (left + right) // 2.", "Narrow the search half based on comparison."],
        solution: {
            code: 'def binary_search(nums: list[int], target: int) -> int:\n    """Return index of target, or -1 if not found."""\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1',
            explanation: "Classic binary search: halve the search space each iteration. O(log n) time complexity, O(1) space.",
        },
    },
    {
        id: "merge-sorted-lists",
        title: "Merge K Sorted Lists",
        company: "Meta",
        difficulty: "Hard",
        topics: ["Algorithms", "Heap"],
        acceptanceRate: 38,
        description: "Given k sorted lists, merge them into a single sorted list using a min-heap for efficiency.",
        examples: [
            { input: "lists = [[1, 4, 7], [2, 5, 8], [3, 6, 9]]", output: "[1, 2, 3, 4, 5, 6, 7, 8, 9]" },
        ],
        starterCode: 'def merge_k_sorted(lists: list[list[int]]) -> list[int]:\n    """Merge k sorted lists into one sorted list."""\n    # Your code here\n    pass',
        hints: ["Use heapq to maintain a min-heap.", "Push (value, list_index, element_index) tuples.", "Pop the smallest, push the next from that list."],
        solution: {
            code: 'import heapq\n\ndef merge_k_sorted(lists: list[list[int]]) -> list[int]:\n    """Merge k sorted lists into one sorted list."""\n    heap = []\n    for i, lst in enumerate(lists):\n        if lst:\n            heapq.heappush(heap, (lst[0], i, 0))\n    \n    result = []\n    while heap:\n        val, list_idx, elem_idx = heapq.heappop(heap)\n        result.append(val)\n        if elem_idx + 1 < len(lists[list_idx]):\n            next_val = lists[list_idx][elem_idx + 1]\n            heapq.heappush(heap, (next_val, list_idx, elem_idx + 1))\n    return result',
            explanation: "Min-heap always gives us the smallest element across all lists. When we pop one, we push the next element from the same list. O(N log k) time.",
        },
    },
];

export function getPythonProblemById(id: string): PythonProblem | undefined {
    return PYTHON_PROBLEMS.find((p) => p.id === id);
}

export function getPythonProblemsByDifficulty(difficulty: string): PythonProblem[] {
    if (difficulty === "All") return PYTHON_PROBLEMS;
    return PYTHON_PROBLEMS.filter((p) => p.difficulty === difficulty);
}
