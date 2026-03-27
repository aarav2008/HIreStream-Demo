import { getDb } from "./db";
import { eq } from "drizzle-orm";
import {
  users, candidates, jobs, applications, recruitmentAgents, employers,
  type User, type InsertUser,
  type Candidate, type InsertCandidate,
  type Job, type InsertJob,
  type Application, type InsertApplication,
  type RecruitmentAgent, type InsertAgent,
  type Employer, type InsertEmployer
} from "@shared/schema";
import { hashPassword } from "./auth";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Candidates
  getCandidateByUserId(userId: string): Promise<Candidate | undefined>;
  createCandidate(candidate: InsertCandidate): Promise<Candidate>;
  updateCandidate(id: string, candidate: Partial<InsertCandidate>): Promise<Candidate>;

  // Jobs
  getJobs(): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, job: Partial<InsertJob>): Promise<Job>;

  // Applications
  getApplicationsByCandidate(candidateId: string): Promise<Application[]>;
  getApplicationsByJob(jobId: string): Promise<Application[]>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplicationStatus(id: string, status: string): Promise<Application>;

  // Agents
  getAgentByUserId(userId: string): Promise<RecruitmentAgent | undefined>;
  createAgent(agent: InsertAgent): Promise<RecruitmentAgent>;

  // Employers
  getEmployerByUserId(userId: string): Promise<Employer | undefined>;
  createEmployer(employer: InsertEmployer): Promise<Employer>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await getDb().select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await getDb().select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const hashedPassword = await hashPassword(insertUser.password);
    const [user] = await getDb().insert(users).values({
      ...insertUser,
      password: hashedPassword,
    }).returning();
    return user;
  }

  async getCandidateByUserId(userId: string): Promise<Candidate | undefined> {
    const [candidate] = await getDb().select().from(candidates).where(eq(candidates.userId, userId));
    return candidate;
  }

  async createCandidate(candidate: InsertCandidate): Promise<Candidate> {
    const [newCandidate] = await getDb().insert(candidates).values(candidate).returning();
    return newCandidate;
  }

  async updateCandidate(id: string, candidate: Partial<InsertCandidate>): Promise<Candidate> {
    const [updatedCandidate] = await getDb().update(candidates)
      .set(candidate)
      .where(eq(candidates.id, id))
      .returning();
    return updatedCandidate;
  }

  async getJobs(): Promise<Job[]> {
    return await getDb().select().from(jobs);
  }

  async getJob(id: string): Promise<Job | undefined> {
    const [job] = await getDb().select().from(jobs).where(eq(jobs.id, id));
    return job;
  }

  async createJob(job: InsertJob): Promise<Job> {
    const [newJob] = await getDb().insert(jobs).values(job).returning();
    return newJob;
  }

  async updateJob(id: string, job: Partial<InsertJob>): Promise<Job> {
    const [updatedJob] = await getDb().update(jobs)
      .set(job)
      .where(eq(jobs.id, id))
      .returning();
    return updatedJob;
  }

  async getApplicationsByCandidate(candidateId: string): Promise<Application[]> {
    return await getDb().select().from(applications).where(eq(applications.candidateId, candidateId));
  }

  async getApplicationsByJob(jobId: string): Promise<Application[]> {
    return await getDb().select().from(applications).where(eq(applications.jobId, jobId));
  }

  async createApplication(application: InsertApplication): Promise<Application> {
    const [newApp] = await getDb().insert(applications).values(application).returning();
    return newApp;
  }

  async updateApplicationStatus(id: string, status: any): Promise<Application> {
    const [updatedApp] = await getDb().update(applications)
      .set({ status })
      .where(eq(applications.id, id))
      .returning();
    return updatedApp;
  }

  async getAgentByUserId(userId: string): Promise<RecruitmentAgent | undefined> {
    const [agent] = await getDb().select().from(recruitmentAgents).where(eq(recruitmentAgents.userId, userId));
    return agent;
  }

  async createAgent(agent: InsertAgent): Promise<RecruitmentAgent> {
    const [newAgent] = await getDb().insert(recruitmentAgents).values(agent).returning();
    return newAgent;
  }

  async getEmployerByUserId(userId: string): Promise<Employer | undefined> {
    const [employer] = await getDb().select().from(employers).where(eq(employers.userId, userId));
    return employer;
  }

  async createEmployer(employer: InsertEmployer): Promise<Employer> {
    const [newEmployer] = await getDb().insert(employers).values(employer).returning();
    return newEmployer;
  }
}

export const storage = new DatabaseStorage();
