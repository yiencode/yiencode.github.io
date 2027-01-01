---
layout: post
title: "用 C++ 写一个快速排序"
date: 2027-01-01 21:00:00 +0800
categories: 编程
excerpt: "快速排序是最常用的排序算法之一。本文用一个简洁的 C++ 实现演示分治思想。"
---

快速排序（Quick Sort）是最常用的排序算法之一，平均时间复杂度 O(n log n)。

## 核心思想：分治

1. 选一个基准值（pivot）
2. 把比基准小的放左边，大的放右边
3. 对左右两部分递归执行

## C++ 实现

```cpp
#include <vector>
using namespace std;

void quickSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[lo + (hi - lo) / 2];
    int i = lo - 1, j = hi + 1;
    while (i < j) {
        do { i++; } while (a[i] < pivot);
        do { j--; } while (a[j] > pivot);
        if (i < j) swap(a[i], a[j]);
    }
    quickSort(a, lo, j);
    quickSort(a, j + 1, hi);
}
```

## 复杂度

| 情况 | 时间复杂度 |
| ---- | ---------- |
| 平均 | O(n log n) |
| 最坏 | O(n²) |
| 空间 | O(log n) |

下一篇打算写归并排序和它的对比，敬请期待。
