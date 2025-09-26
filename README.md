# Algorithm Visualizer

A comprehensive, interactive web application for visualizing and learning various algorithms through step-by-step animations and explanations.

## 🚀 Features

### **Sorting Algorithms**
- **Bubble Sort** - Simple comparison-based sorting
- **Selection Sort** - In-place comparison sorting
- **Insertion Sort** - Builds final array one item at a time
- **Quick Sort** - Divide-and-conquer sorting algorithm
- **Merge Sort** - Recursive divide-and-conquer approach
- **Heap Sort** - Comparison-based sorting using heap data structure

### **Searching Algorithms**
- **Linear Search** - Sequential search through array
- **Binary Search** - Efficient search in sorted arrays

### **Graph Algorithms**
- **Depth-First Search (DFS)** - Graph traversal algorithm
- **Breadth-First Search (BFS)** - Level-by-level graph traversal
- **Dijkstra's Algorithm** - Shortest path finding

### **Interactive Features**
- **Real-time Visualization** - Watch algorithms execute step-by-step
- **Speed Control** - Adjust animation speed (0.25x to 8x)
- **Step-by-step Control** - Manual navigation through algorithm steps
- **Array Generation** - Create random, sorted, or custom arrays
- **Size Control** - Adjust array size from 5 to 50 elements
- **Progress Tracking** - Visual progress bar and step counter

### **Educational Content**
- **Algorithm Explanations** - Detailed descriptions of how each algorithm works
- **Pseudocode Display** - Step-by-step algorithm implementation
- **Complexity Analysis** - Time and space complexity information
- **Visual Feedback** - Color-coded elements for different states

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd algo-visualizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🚀 Usage

### **Getting Started**
1. Select an algorithm from the left sidebar
2. Choose array size and generate a new array
3. Click "Play" to start the visualization
4. Use controls to pause, reset, or step through manually

### **Controls**
- **Play/Pause**: Start or pause the animation
- **Reset**: Return to the beginning
- **Step Forward/Backward**: Navigate manually through steps
- **Speed Control**: Adjust animation speed
- **Array Size**: Change the number of elements
- **New Array**: Generate a new random array

### **Visual Elements**
- **Gray**: Normal elements
- **Yellow**: Elements being compared
- **Red**: Elements being swapped
- **Green**: Sorted elements
- **Blue**: Current element being processed

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── AlgorithmSelector.tsx
│   ├── ArrayVisualization.tsx
│   └── Controls.tsx
├── algorithms/          # Algorithm implementations
│   ├── sorting.ts
│   └── searching.ts
├── data/               # Algorithm metadata
│   └── algorithms.ts
├── types/              # TypeScript interfaces
│   └── index.ts
├── utils/              # Utility functions
│   └── arrayUtils.ts
├── App.tsx             # Main application component
└── index.tsx           # Application entry point
```

## 🎯 Learning Objectives

This project helps you understand:

- **Algorithm Logic**: How each algorithm works step-by-step
- **Time Complexity**: Performance characteristics of different approaches
- **Space Complexity**: Memory usage patterns
- **Data Structure Usage**: How algorithms interact with data
- **Optimization Techniques**: Trade-offs between different approaches

## 🔧 Customization

### **Adding New Algorithms**
1. Implement the algorithm in the appropriate file (e.g., `sorting.ts`)
2. Add algorithm metadata to `algorithms.ts`
3. Update the main App component to handle the new algorithm

### **Modifying Visualizations**
- Customize colors in `ArrayVisualization.tsx`
- Adjust animation timing in component files
- Modify the visual representation of array elements

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices
- Different screen sizes and orientations

## 🚀 Future Enhancements

- **More Algorithms**: Add pathfinding, dynamic programming, etc.
- **Data Structure Visualizations**: Trees, graphs, heaps
- **Performance Metrics**: Real-time complexity analysis
- **Export Features**: Save visualizations as GIFs/videos
- **User Accounts**: Save favorite algorithms and progress
- **Mobile App**: Native mobile application
- **Offline Support**: Progressive Web App features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- The open-source community for inspiration and tools

## 📞 Support

If you have questions or need help:
- Open an issue on GitHub
- Check the documentation
- Review the code examples

---

**Happy Learning! 🎓**

*Built with ❤️ for the programming community*
