// Types for diffs, files, changes

export type Diff = {
    file: string;
    diff: string;
};

export type File = {
    name: string;
    diff: string;
};

export type Change = {
    file: string;
    diff: string;
};