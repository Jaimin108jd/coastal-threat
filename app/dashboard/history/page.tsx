"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function HistoryPage() {
    const threats = useQuery(api.sensors.getThreats);

    return (
        <div className="p-4 md:p-8 h-full bg-background flex flex-col gap-6 max-w-6xl mx-auto">
            <div>
                <h1 className="text-2xl md:text-3xl font-mono font-bold tracking-widest text-foreground flex items-center gap-3">
                    <span className="h-2 w-2 bg-primary rounded-sm shadow-[0_0_10px_currentColor] animate-pulse" />
                    THREAT_ARCHIVE
                </h1>
                <p className="text-muted-foreground font-mono mt-2 text-sm ml-5">Historical severity evaluations</p>
            </div>

            <div className="rounded-sm border border-border bg-card overflow-hidden shadow-2xl">
                <Table>
                    <TableHeader>
                        <TableRow className="border-border hover:bg-transparent bg-muted/30">
                            <TableHead className="font-mono text-primary tracking-widest">TIMESTAMP</TableHead>
                            <TableHead className="font-mono text-primary tracking-widest">SEVERITY</TableHead>
                            <TableHead className="font-mono text-primary tracking-widest flex-1">MESSAGE</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {threats === undefined ? (
                            <TableRow>
                                <TableCell colSpan={3} className="h-24 text-center font-mono text-muted-foreground">
                                    FETCHING ARCHIVES...
                                </TableCell>
                            </TableRow>
                        ) : threats.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={3} className="h-24 text-center font-mono text-muted-foreground">
                                    NO THREATS RECORDED
                                </TableCell>
                            </TableRow>
                        ) : (
                            threats.map((threat) => (
                                <TableRow key={threat._id} className="border-border/50 hover:bg-muted/20">
                                    <TableCell className="font-mono text-xs text-muted-foreground w-[200px]">
                                        {new Date(threat.createdAt).toLocaleString()}
                                    </TableCell>
                                    <TableCell className="w-[120px]">
                                        <Badge variant={threat.severity === "RED" ? "destructive" : "secondary"} className="font-mono rounded-sm px-2 uppercase shadow-sm">
                                            {threat.severity}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="font-mono font-medium text-foreground/90">
                                        {threat.message}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
