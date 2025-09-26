import { AlgorithmInfo } from '../types';

export const algorithms: AlgorithmInfo[] = [
  // Sorting Algorithms
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'sorting',
    description: 'A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'procedure bubbleSort(array)',
      '  n = length(array)',
      '  for i = 0 to n-1',
      '    for j = 0 to n-i-1',
      '      if array[j] > array[j+1]',
      '        swap(array[j], array[j+1])',
      '      end if',
      '    end for',
      '  end for',
      'end procedure'
    ],
    explanation: 'Bubble Sort works by repeatedly stepping through the list to be sorted, comparing each pair of adjacent items and swapping them if they are in the wrong order. The pass through the list is repeated until no swaps are needed, which indicates that the list is sorted.'
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'sorting',
    description: 'An in-place comparison sorting algorithm that divides the input list into two parts: a sorted sublist and an unsorted sublist.',
    timeComplexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'procedure selectionSort(array)',
      '  n = length(array)',
      '  for i = 0 to n-1',
      '    minIndex = i',
      '    for j = i+1 to n',
      '      if array[j] < array[minIndex]',
      '        minIndex = j',
      '      end if',
      '    end for',
      '    if minIndex != i',
      '      swap(array[i], array[minIndex])',
      '    end if',
      '  end for',
      'end procedure'
    ],
    explanation: 'Selection Sort divides the input list into two parts: a sorted sublist of items which is built up from left to right and a sublist of the remaining unsorted items. The algorithm repeatedly selects the smallest element from the unsorted sublist and places it at the end of the sorted sublist.'
  },
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'sorting',
    description: 'A simple sorting algorithm that builds the final sorted array one item at a time by repeatedly inserting a new element into the sorted portion of the array.',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'procedure insertionSort(array)',
      '  n = length(array)',
      '  for i = 1 to n-1',
      '    key = array[i]',
      '    j = i-1',
      '    while j >= 0 and array[j] > key',
      '      array[j+1] = array[j]',
      '      j = j-1',
      '    end while',
      '    array[j+1] = key',
      '  end for',
      'end procedure'
    ],
    explanation: 'Insertion Sort is a simple sorting algorithm that works similar to the way you sort playing cards in your hands. The array is virtually split into a sorted and an unsorted part. Values from the unsorted part are picked and placed at the correct position in the sorted part.'
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'sorting',
    description: 'A divide-and-conquer algorithm that recursively breaks down a problem into two or more sub-problems until they become simple enough to solve directly.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)'
    },
    spaceComplexity: 'O(n)',
    pseudocode: [
      'procedure mergeSort(array)',
      '  if length(array) <= 1',
      '    return array',
      '  end if',
      '  mid = length(array) / 2',
      '  left = mergeSort(array[0:mid])',
      '  right = mergeSort(array[mid:end])',
      '  return merge(left, right)',
      'end procedure',
      '',
      'procedure merge(left, right)',
      '  result = []',
      '  while left and right are not empty',
      '    if left[0] <= right[0]',
      '      append left[0] to result',
      '      remove left[0] from left',
      '    else',
      '      append right[0] to result',
      '      remove right[0] from right',
      '    end if',
      '  end while',
      '  append remaining elements to result',
      '  return result',
      'end procedure'
    ],
    explanation: 'Merge Sort is a divide-and-conquer algorithm that recursively breaks down a problem into two or more sub-problems until they become simple enough to solve directly. The solutions to the sub-problems are then combined to give a solution to the original problem.'
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'sorting',
    description: 'A highly efficient, comparison-based sorting algorithm that uses a divide-and-conquer strategy to sort elements.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(log n)',
    pseudocode: [
      'procedure quickSort(array, low, high)',
      '  if low < high',
      '    pivotIndex = partition(array, low, high)',
      '    quickSort(array, low, pivotIndex - 1)',
      '    quickSort(array, pivotIndex + 1, high)',
      '  end if',
      'end procedure',
      '',
      'procedure partition(array, low, high)',
      '  pivot = array[high]',
      '  i = low - 1',
      '  for j = low to high - 1',
      '    if array[j] <= pivot',
      '      i = i + 1',
      '      swap(array[i], array[j])',
      '    end if',
      '  end for',
      '  swap(array[i + 1], array[high])',
      '  return i + 1',
      'end procedure'
    ],
    explanation: 'Quick Sort is a highly efficient, comparison-based sorting algorithm that uses a divide-and-conquer strategy. It picks an element as a pivot and partitions the given array around the picked pivot. The key process in Quick Sort is partition().'
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: 'sorting',
    description: 'A comparison-based sorting algorithm that uses a binary heap data structure to sort elements.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'procedure heapSort(array)',
      '  n = length(array)',
      '  buildMaxHeap(array, n)',
      '  for i = n-1 downto 1',
      '    swap(array[0], array[i])',
      '    heapify(array, i, 0)',
      '  end for',
      'end procedure',
      '',
      'procedure buildMaxHeap(array, n)',
      '  for i = n/2 - 1 downto 0',
      '    heapify(array, n, i)',
      '  end for',
      'end procedure',
      '',
      'procedure heapify(array, n, i)',
      '  largest = i',
      '  left = 2*i + 1',
      '  right = 2*i + 2',
      '  if left < n and array[left] > array[largest]',
      '    largest = left',
      '  end if',
      '  if right < n and array[right] > array[largest]',
      '    largest = right',
      '  end if',
      '  if largest != i',
      '    swap(array[i], array[largest])',
      '    heapify(array, n, largest)',
      '  end if',
      'end procedure'
    ],
    explanation: 'Heap Sort is a comparison-based sorting algorithm that uses a binary heap data structure to sort elements. It divides its input into a sorted and an unsorted region, and iteratively shrinks the unsorted region by extracting the largest element and moving that to the sorted region.'
  },
  // Searching Algorithms
  {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'searching',
    description: 'A simple search algorithm that checks each element in the list sequentially until the desired element is found.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'procedure linearSearch(array, target)',
      '  n = length(array)',
      '  for i = 0 to n-1',
      '    if array[i] == target',
      '      return i',
      '    end if',
      '  end for',
      '  return -1',
      'end procedure'
    ],
    explanation: 'Linear Search is a method for finding a particular value in a list that checks each element in sequence until the desired element is found or the end of the list is reached. It is the simplest search algorithm and is suitable for small lists or unsorted data.'
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'searching',
    description: 'An efficient search algorithm that finds the position of a target value within a sorted array by repeatedly dividing the search interval in half.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'procedure binarySearch(array, target)',
      '  left = 0',
      '  right = length(array) - 1',
      '  while left <= right',
      '    mid = (left + right) / 2',
      '    if array[mid] == target',
      '      return mid',
      '    else if array[mid] < target',
      '      left = mid + 1',
      '    else',
      '      right = mid - 1',
      '    end if',
      '  end while',
      '  return -1',
      'end procedure'
    ],
    explanation: 'Binary Search is an efficient algorithm for finding an element in a sorted array. It works by repeatedly dividing the search interval in half. If the value of the search key is less than the item in the middle of the interval, narrow the interval to the lower half. Otherwise narrow it to the upper half.'
  },
  // Graph Algorithms
  {
    id: 'dfs',
    name: 'Depth-First Search',
    category: 'graph',
    description: 'A graph traversal algorithm that explores as far as possible along each branch before backtracking.',
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)'
    },
    spaceComplexity: 'O(V)',
    pseudocode: [
      'procedure DFS(graph, start)',
      '  visited = set()',
      '  stack = [start]',
      '  while stack is not empty',
      '    vertex = stack.pop()',
      '    if vertex not in visited',
      '      visited.add(vertex)',
      '      for neighbor in graph[vertex]',
      '        if neighbor not in visited',
      '          stack.append(neighbor)',
      '        end if',
      '      end for',
      '    end if',
      '  end while',
      'end procedure'
    ],
    explanation: 'Depth-First Search (DFS) is an algorithm for traversing or searching tree or graph data structures. The algorithm starts at the root node and explores as far as possible along each branch before backtracking. It uses a stack data structure to remember to get back to the starting point.'
  },
  {
    id: 'bfs',
    name: 'Breadth-First Search',
    category: 'graph',
    description: 'A graph traversal algorithm that explores all the vertices at the present depth before moving on to vertices at the next depth level.',
    timeComplexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)'
    },
    spaceComplexity: 'O(V)',
    pseudocode: [
      'procedure BFS(graph, start)',
      '  visited = set()',
      '  queue = [start]',
      '  visited.add(start)',
      '  while queue is not empty',
      '    vertex = queue.pop(0)',
      '    for neighbor in graph[vertex]',
      '      if neighbor not in visited',
      '        visited.add(neighbor)',
      '        queue.append(neighbor)',
      '      end if',
      '    end for',
      '  end while',
      'end procedure'
    ],
    explanation: 'Breadth-First Search (BFS) is an algorithm for traversing or searching tree or graph data structures. It starts at the tree root and explores all of the neighbor nodes at the present depth prior to moving on to the nodes at the next depth level. It uses a queue data structure.'
  },
  {
    id: 'dijkstra',
    name: 'Dijkstra\'s Algorithm',
    category: 'graph',
    description: 'An algorithm for finding the shortest paths between nodes in a graph, which may represent networks.',
    timeComplexity: {
      best: 'O(V²)',
      average: 'O(V²)',
      worst: 'O(V²)'
    },
    spaceComplexity: 'O(V)',
    pseudocode: [
      'procedure dijkstra(graph, start)',
      '  distances = [infinity] * V',
      '  distances[start] = 0',
      '  unvisited = set(range(V))',
      '  while unvisited is not empty',
      '    current = min(unvisited, key=lambda x: distances[x])',
      '    unvisited.remove(current)',
      '    for neighbor, weight in graph[current]',
      '      if neighbor in unvisited',
      '        new_distance = distances[current] + weight',
      '        if new_distance < distances[neighbor]',
      '          distances[neighbor] = new_distance',
      '        end if',
      '      end if',
      '    end for',
      '  end while',
      '  return distances',
      'end procedure'
    ],
    explanation: 'Dijkstra\'s algorithm is an algorithm for finding the shortest paths between nodes in a graph, which may represent networks. The algorithm exists in many variants; Dijkstra\'s original variant found the shortest path between two nodes, but a more common variant fixes a single node as the "source" node and finds shortest paths from the source to all other nodes in the graph.'
  }
];
